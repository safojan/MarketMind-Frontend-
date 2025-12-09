/**
 * Business to TrendSense Signal Generator
 * Converts business data from port 3000 to TrendSense signals for port 8000
 */

import type { Business, Product, Service, ValueProposition } from './types';
import { trendsenseApi } from './trendsense-api';

/**
 * Sanitize business ID to meet TrendSense requirements (min 3 chars)
 */
export function sanitizeBusinessId(businessId: string | number): string {
  const id = String(businessId);
  // Pad with zeros if less than 3 characters
  return id.padStart(3, '0');
}

/**
 * Sanitize keyword to remove invalid characters and enforce max length
 */
function sanitizeKeyword(keyword: string): string {
  if (!keyword) return '';
  
  // Remove special characters, keep only alphanumeric, spaces, and hyphens
  const cleaned = keyword
    .replace(/[^a-zA-Z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
  
  // Enforce max 100 characters
  return cleaned.length > 100 ? cleaned.substring(0, 100).trim() : cleaned;
}

/**
 * Extract top keywords with frequency analysis and 2-word combinations
 */
function extractKeywords(text: string, maxKeywords: number = 5): string[] {
  if (!text) return [];
  
  // Expanded stop words list
  const stopWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by',
    'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does',
    'did', 'will', 'would', 'should', 'could', 'may', 'might', 'must', 'can', 'this', 'that',
    'these', 'those', 'it', 'its', 'from', 'as', 'into', 'through', 'during', 'before', 'after',
    'above', 'below', 'up', 'down', 'out', 'off', 'over', 'under', 'again', 'further', 'then',
    'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all', 'both', 'each', 'few', 'more',
    'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own', 'same', 'so', 'than',
    'too', 'very', 'just', 'our', 'your', 'their'
  ]);
  
  // Clean and split text into words
  const cleanedText = text
    .toLowerCase()
    .replace(/[^\w\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  
  const words = cleanedText
    .split(/\s+/)
    .map(word => sanitizeKeyword(word))
    .filter(word => word.length > 2 && !stopWords.has(word));
  
  if (words.length === 0) return [];
  
  // Count word frequencies
  const wordFreq = new Map<string, number>();
  words.forEach(word => {
    wordFreq.set(word, (wordFreq.get(word) || 0) + 1);
  });
  
  // Get top single words by frequency
  const topWords = Array.from(wordFreq.entries())
    .sort((a, b) => b[1] - a[1]) // Sort by frequency descending
    .slice(0, Math.ceil(maxKeywords / 2)) // Take top half
    .map(([word]) => word);
  
  // Generate 2-word combinations from frequent words
  const bigrams: string[] = [];
  for (let i = 0; i < words.length - 1; i++) {
    const word1 = words[i];
    const word2 = words[i + 1];
    
    // Only create bigram if both words are meaningful
    if (word1.length > 2 && word2.length > 2 && 
        !stopWords.has(word1) && !stopWords.has(word2)) {
      const bigram = `${word1} ${word2}`;
      if (bigram.length <= 100) {
        bigrams.push(bigram);
      }
    }
  }
  
  // Count bigram frequencies
  const bigramFreq = new Map<string, number>();
  bigrams.forEach(bigram => {
    bigramFreq.set(bigram, (bigramFreq.get(bigram) || 0) + 1);
  });
  
  // Get top bigrams by frequency
  const topBigrams = Array.from(bigramFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, Math.floor(maxKeywords / 2)) // Take remaining slots
    .map(([bigram]) => bigram);
  
  // Combine single words and bigrams
  const keywords = [...topWords, ...topBigrams]
    .filter(kw => kw.length > 0 && kw.length <= 100)
    .slice(0, maxKeywords);
  
  return keywords.length > 0 ? keywords : ['product']; // Fallback
}

/**
 * Generate signal from product
 */
function generateProductSignal(product: Product, businessId: string, businessLocation: string) {
  const sanitizedBusinessId = sanitizeBusinessId(businessId);
  
  // Combine name and description for better keyword extraction
  const combinedText = `${product.name} ${product.description || ''}`;
  
  // Extract top 3-4 keywords (mix of single words and bigrams)
  const extractedKeywords = extractKeywords(combinedText, 4);
  
  // Ensure we have at least one valid keyword
  const keywords = extractedKeywords.length > 0 ? extractedKeywords : ['product'];
  
  return {
    business_id: sanitizedBusinessId,
    source: 'internal',
    signal_type: 'business_metric',
    topic_keywords: keywords,
    raw_volume: product.price ? parseFloat(product.price.toString()) : 100,
    confidence_score: parseFloat(product.confidence_score || '0.85'),
    geographic_scope: product.location || businessLocation || 'global',
    timestamp: new Date().toISOString(),
    metadata: {
      type: 'product',
      name: product.name,
      price: product.price,
      currency: product.currency,
      source_url: product.source_url,
    }
  };
}

/**
 * Generate signal from service
 */
function generateServiceSignal(service: Service, businessId: string, businessLocation: string) {
  const sanitizedBusinessId = sanitizeBusinessId(businessId);
  
  // Combine name and description for better keyword extraction
  const combinedText = `${service.name} ${service.description || ''}`;
  
  // Extract top 3-4 keywords (mix of single words and bigrams)
  const extractedKeywords = extractKeywords(combinedText, 4);
  
  // Ensure we have at least one valid keyword
  const keywords = extractedKeywords.length > 0 ? extractedKeywords : ['service'];
  
  return {
    business_id: sanitizedBusinessId,
    source: 'internal',
    signal_type: 'business_metric',
    topic_keywords: keywords,
    raw_volume: service.price ? parseFloat(service.price.toString()) : 100,
    confidence_score: parseFloat(service.confidence_score || '0.85'),
    geographic_scope: service.location || businessLocation || 'global',
    timestamp: new Date().toISOString(),
    metadata: {
      type: 'service',
      name: service.name,
      price: service.price,
      currency: service.currency,
    }
  };
}

/**
 * Generate signal from value proposition
 */
function generateValuePropSignal(vp: ValueProposition, businessId: string, businessLocation: string) {
  const sanitizedBusinessId = sanitizeBusinessId(businessId);
  
  // Combine name and description for better keyword extraction
  const combinedText = `${vp.name} ${vp.description || ''}`;
  
  // Extract top 3-4 keywords (mix of single words and bigrams)
  const extractedKeywords = extractKeywords(combinedText, 4);
  
  // Ensure we have at least one valid keyword
  const keywords = extractedKeywords.length > 0 ? extractedKeywords : ['value-proposition'];
  
  return {
    business_id: sanitizedBusinessId,
    source: 'internal',
    signal_type: 'business_metric',
    topic_keywords: keywords,
    raw_volume: 150, // Higher weight for value props
    confidence_score: 0.9,
    geographic_scope: businessLocation || 'global',
    timestamp: new Date().toISOString(),
    metadata: {
      type: 'value_proposition',
      name: vp.name,
      description: vp.description,
    }
  };
}

/**
 * Generate industry signal
 */
function generateIndustrySignal(business: Business) {
  const sanitizedBusinessId = sanitizeBusinessId(business.business_id);
  
  // Combine industry, category, and description for comprehensive keyword extraction
  const combinedText = `${business.industry} ${business.business_category || ''} ${business.description}`;
  
  // Extract top 5 keywords (mix of single words and bigrams)
  const extractedKeywords = extractKeywords(combinedText, 5);
  
  // Ensure we have at least one valid keyword
  const keywords = extractedKeywords.length > 0 ? extractedKeywords : ['business'];
  
  const totalEntities = 
    business.entities.products.length +
    business.entities.services.length +
    business.entities.value_propositions.length;
  
  return {
    business_id: sanitizedBusinessId,
    source: 'internal',
    signal_type: 'business_metric',
    topic_keywords: keywords,
    raw_volume: totalEntities * 100,
    confidence_score: 0.95,
    geographic_scope: business.country || 'global',
    timestamp: new Date().toISOString(),
    metadata: {
      type: 'industry',
      business_name: business.name,
      industry: business.industry,
      category: business.business_category,
      total_products: business.entities.products.length,
      total_services: business.entities.services.length,
    }
  };
}

/**
 * Generate all signals from business data
 */
export function generateBusinessSignals(business: Business) {
  const businessId = sanitizeBusinessId(business.business_id);
  const businessLocation = business.country || 'global';
  const signals = [];
  
  // Industry signal
  signals.push(generateIndustrySignal(business));
  
  // Product signals
  business.entities.products.forEach(product => {
    signals.push(generateProductSignal(product, businessId, businessLocation));
  });
  
  // Service signals
  business.entities.services.forEach(service => {
    signals.push(generateServiceSignal(service, businessId, businessLocation));
  });
  
  // Value proposition signals
  business.entities.value_propositions.forEach(vp => {
    signals.push(generateValuePropSignal(vp, businessId, businessLocation));
  });
  
  return signals;
}

/**
 * Ingest signals to TrendSense
 */
export async function ingestBusinessSignals(signals: any[]) {
  const results = {
    success: 0,
    failed: 0,
    errors: [] as string[],
    details: [] as Array<{ signal: any; error: string }>,
  };
  
  for (const signal of signals) {
    try {
      await trendsenseApi.signals.ingest(signal);
      results.success++;
    } catch (error) {
      results.failed++;
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      results.errors.push(errorMsg);
      results.details.push({
        signal: { 
          keywords: signal.topic_keywords?.slice(0, 3),
          type: signal.metadata?.type 
        },
        error: errorMsg
      });
      console.error('Failed to ingest signal:', signal.topic_keywords, errorMsg);
    }
  }
  
  return results;
}

/**
 * Trigger TrendSense analysis for business
 */
export async function analyzeBusinessTrends(businessId: string | number) {
  const sanitizedBusinessId = sanitizeBusinessId(businessId);
  
  try {
    // Trigger clustering
    await trendsenseApi.clustering.trigger({
      business_id: sanitizedBusinessId,
      min_cluster_size: 2,
    });
    
    // Wait for processing (adjust timeout as needed)
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Get results
    const [clusters, opportunities, forecasts] = await Promise.all([
      trendsenseApi.clustering.getClusters({ business_id: sanitizedBusinessId, limit: 20 }),
      trendsenseApi.opportunities.list({ business_id: sanitizedBusinessId, limit: 20 }),
      trendsenseApi.forecasting.list({ business_id: sanitizedBusinessId, limit: 20 }),
    ]);
    
    return {
      success: true,
      clusters,
      opportunities,
      forecasts,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Analysis failed',
    };
  }
}

/**
 * Complete integration: Generate signals, ingest, and analyze
 */
export async function integrateBusinessWithTrendSense(business: Business) {
  const businessId = business.business_id.toString();
  
  // Step 1: Generate signals
  const signals = generateBusinessSignals(business);
  
  // Step 2: Ingest signals
  const ingestResults = await ingestBusinessSignals(signals);
  
  if (ingestResults.failed > 0) {
    console.warn(`Failed to ingest ${ingestResults.failed} signals:`, ingestResults.errors);
  }
  
  // Step 3: Trigger analysis
  const analysisResults = await analyzeBusinessTrends(businessId);
  
  return {
    signals_generated: signals.length,
    signals_ingested: ingestResults.success,
    signals_failed: ingestResults.failed,
    analysis: analysisResults,
  };
}

/**
 * Get business insights summary
 */
export async function getBusinessInsights(businessId: string | number) {
  const sanitizedBusinessId = sanitizeBusinessId(businessId);
  
  try {
    const [summary, signals, clusters, opportunities] = await Promise.all([
      trendsenseApi.dashboard.getSummary(),
      trendsenseApi.signals.getStats({ business_id: sanitizedBusinessId }),
      trendsenseApi.clustering.getClusters({ business_id: sanitizedBusinessId, limit: 10 }),
      trendsenseApi.opportunities.getHighPriority({ business_id: sanitizedBusinessId, limit: 10 }),
    ]);
    
    return {
      success: true,
      summary,
      signals,
      clusters,
      opportunities,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get insights',
    };
  }
}
