/**
 * AI Creative Generation System
 * Generates advertisement images using business data and market trends
 */

import type { Business, Product, Service, ValueProposition } from './types';
import { trendsenseApi } from './trendsense-api';
import { sanitizeBusinessId } from './business-to-trendsense';
import type { Cluster, Signal } from './trendsense-types';

export interface CreativeOptions {
  selectedProducts: string[];
  selectedServices: string[];
  selectedValueProps: string[];
  adType: 'product' | 'service' | 'brand' | 'promotional';
  style: 'modern' | 'minimalist' | 'bold' | 'elegant' | 'playful';
  colorScheme: 'brand' | 'vibrant' | 'muted' | 'monochrome';
}

export interface CreativeHistory {
  id: string;
  businessId: string;
  prompt: string;
  imageUrl: string;
  options: CreativeOptions;
  createdAt: string;
}

/**
 * Fetch top signals for the business
 */
async function getTopSignals(businessId: string): Promise<Signal[]> {
  try {
    const sanitizedId = sanitizeBusinessId(businessId);
    const response = await trendsenseApi.signals.list({
      business_id: sanitizedId,
      limit: 5
    });
    
    const signals = (response as any).signals || [];
    // Sort by signal strength and take top 2
    return signals
      .sort((a: Signal, b: Signal) => (b.signal_strength || 0) - (a.signal_strength || 0))
      .slice(0, 2);
  } catch (error) {
    console.error('Failed to fetch signals:', error);
    return [];
  }
}

/**
 * Fetch top trend cluster for the business
 */
async function getTopTrend(businessId: string): Promise<Cluster | null> {
  try {
    const sanitizedId = sanitizeBusinessId(businessId);
    const response = await trendsenseApi.clustering.getClusters({
      business_id: sanitizedId,
      limit: 10
    });
    
    const clusters = (response as any).clusters || [];
    // Find cluster with highest momentum and strength
    const topCluster = clusters.sort((a: Cluster, b: Cluster) => {
      const scoreA = a.metrics.momentum_score * 0.6 + a.metrics.strength_score * 0.4;
      const scoreB = b.metrics.momentum_score * 0.6 + b.metrics.strength_score * 0.4;
      return scoreB - scoreA;
    })[0];
    
    return topCluster || null;
  } catch (error) {
    console.error('Failed to fetch trends:', error);
    return null;
  }
}

/**
 * Generate detailed prompt for AI image generation
 */
export async function generateAdPrompt(
  business: Business,
  options: CreativeOptions
): Promise<string> {
  // Get market intelligence
  const [topSignals, topTrend] = await Promise.all([
    getTopSignals(business.business_id.toString()),
    getTopTrend(business.business_id.toString())
  ]);

  // Build prompt sections
  const sections: string[] = [];

  // 1. Ad Type and Style
  const styleDescriptions = {
    modern: 'sleek, contemporary, clean lines, professional',
    minimalist: 'simple, uncluttered, elegant, focused',
    bold: 'vibrant, eye-catching, dynamic, energetic',
    elegant: 'sophisticated, refined, luxurious, premium',
    playful: 'fun, creative, colorful, engaging'
  };

  const colorDescriptions = {
    brand: 'brand colors, consistent identity',
    vibrant: 'bright, saturated colors, high contrast',
    muted: 'soft, pastel tones, subtle palette',
    monochrome: 'black and white, grayscale, classic'
  };

  sections.push(
    `Create a ${styleDescriptions[options.style]} ${options.adType} advertisement with ${colorDescriptions[options.colorScheme]}.`
  );

  // 2. Business Context
  sections.push(
    `Business: ${business.name}, ${business.industry} industry.`
  );

  // 3. Selected Products
  if (options.selectedProducts.length > 0) {
    const products = business.entities.products.filter(p => 
      options.selectedProducts.includes(p.name)
    );
    const productDesc = products.map(p => 
      `${p.name}${p.description ? ` (${p.description.substring(0, 100)})` : ''}`
    ).join(', ');
    sections.push(`Featured products: ${productDesc}.`);
  }

  // 4. Selected Services
  if (options.selectedServices.length > 0) {
    const services = business.entities.services.filter(s => 
      options.selectedServices.includes(s.name)
    );
    const serviceDesc = services.map(s => 
      `${s.name}${s.description ? ` (${s.description.substring(0, 100)})` : ''}`
    ).join(', ');
    sections.push(`Featured services: ${serviceDesc}.`);
  }

  // 5. Selected Value Propositions
  if (options.selectedValueProps.length > 0) {
    const valueProps = business.entities.value_propositions.filter(vp => 
      options.selectedValueProps.includes(vp.name)
    );
    const vpDesc = valueProps.map(vp => vp.name).join(', ');
    sections.push(`Key selling points: ${vpDesc}.`);
  }

  // 6. Market Trends (if available)
  if (topTrend) {
    const trendKeywords = topTrend.representative_keywords.slice(0, 3).join(', ');
    sections.push(
      `Trending market themes: ${trendKeywords} (momentum: ${(topTrend.metrics.momentum_score * 100).toFixed(0)}%).`
    );
  }

  // 7. Top Signals (if available)
  if (topSignals.length > 0) {
    const signalKeywords = topSignals
      .flatMap(s => s.topic_keywords?.slice(0, 2) || [])
      .filter((v, i, a) => a.indexOf(v) === i) // unique
      .slice(0, 4)
      .join(', ');
    if (signalKeywords) {
      sections.push(`Market signals: ${signalKeywords}.`);
    }
  }

  // 8. Visual Requirements
  sections.push(
    'High quality, professional photography style, suitable for social media and digital advertising.',
    'Include clear focal point, balanced composition, and strong visual hierarchy.',
    'No text or typography in the image - pure visual content only.'
  );

  // Combine all sections
  return sections.join(' ');
}

/**
 * Generate advertisement image using AI model
 */
export async function generateAdImage(
  prompt: string,
  businessId: string
): Promise<{ success: boolean; imageUrl?: string; error?: string }> {
  try {
    const requestPayload = {
      model: 'flux-turbo',
      prompt: prompt,
      n: 1,
      size: '1024x1024',
      response_format: 'url'
    };
    
    // Console log the request for debugging
    console.log('🎨 AI Image Generation Request:', {
      endpoint: 'http://localhost:1234/v1/images/generations',
      method: 'POST',
      payload: requestPayload,
      promptLength: prompt.length,
      timestamp: new Date().toISOString()
    });
    
    const response = await fetch('http://localhost:1234/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestPayload),
    });

    if (!response.ok) {
      throw new Error(`AI model returned ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    
    if (data.data && data.data[0] && data.data[0].url) {
      // Download and save the image
      const imageUrl = data.data[0].url;
      const imageResponse = await fetch(imageUrl);
      const imageBlob = await imageResponse.blob();
      
      // Save to public folder via API route
      const formData = new FormData();
      formData.append('image', imageBlob);
      formData.append('businessId', businessId);
      
      const saveResponse = await fetch('/api/save-creative', {
        method: 'POST',
        body: formData,
      });
      
      if (!saveResponse.ok) {
        throw new Error('Failed to save image');
      }
      
      const saveData = await saveResponse.json();
      return { success: true, imageUrl: saveData.imageUrl };
    }

    throw new Error('No image URL in response');
  } catch (error) {
    console.error('Failed to generate image:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Save creative to history
 */
export function saveCreativeHistory(creative: Omit<CreativeHistory, 'id' | 'createdAt'>): CreativeHistory {
  const history: CreativeHistory = {
    ...creative,
    id: `creative_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString()
  };
  
  // Get existing history from localStorage
  const existingHistory = getCreativeHistory(creative.businessId);
  existingHistory.unshift(history);
  
  // Keep only last 50 creatives
  const trimmedHistory = existingHistory.slice(0, 50);
  
  // Save to localStorage
  localStorage.setItem(
    `creative_history_${creative.businessId}`,
    JSON.stringify(trimmedHistory)
  );
  
  return history;
}

/**
 * Get creative history for business
 */
export function getCreativeHistory(businessId: string): CreativeHistory[] {
  try {
    const stored = localStorage.getItem(`creative_history_${businessId}`);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load history:', error);
    return [];
  }
}

/**
 * Delete creative from history
 */
export function deleteCreative(businessId: string, creativeId: string): void {
  const history = getCreativeHistory(businessId);
  const filtered = history.filter(c => c.id !== creativeId);
  localStorage.setItem(
    `creative_history_${businessId}`,
    JSON.stringify(filtered)
  );
}
