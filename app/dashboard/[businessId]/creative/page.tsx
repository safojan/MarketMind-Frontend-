'use client';

import { use, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { 
  Loader2, Sparkles, Image as ImageIcon, Download, Trash2, 
  CheckCircle2, AlertCircle, RefreshCw 
} from 'lucide-react';
import { apiClient } from "@/lib/api-client";
import { 
  generateAdPrompt, 
  generateAdImage, 
  saveCreativeHistory, 
  getCreativeHistory,
  deleteCreative,
  type CreativeOptions,
  type CreativeHistory
} from "@/lib/creative-generator";
import type { Business } from "@/lib/types";
import Image from 'next/image';

export default function CreativePage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [history, setHistory] = useState<CreativeHistory[]>([]);
  
  const [options, setOptions] = useState<CreativeOptions>({
    selectedProducts: [],
    selectedServices: [],
    selectedValueProps: [],
    adType: 'product',
    style: 'modern',
    colorScheme: 'brand'
  });

  useEffect(() => {
    loadBusiness();
    loadHistory();
  }, [businessId]);

  async function loadBusiness() {
    try {
      const response = await apiClient.getBusiness(Number(businessId));
      if (response.success) {
        setBusiness(response.business);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load business');
    } finally {
      setLoading(false);
    }
  }

  function loadHistory() {
    const hist = getCreativeHistory(businessId);
    setHistory(hist);
  }

  const handleGenerate = async () => {
    if (!business) return;
    
    setGenerating(true);
    setError(null);
    setSuccess(null);
    setGeneratedImage(null);
    
    try {
      // Step 1: Generate prompt
      const prompt = await generateAdPrompt(business, options);
      setGeneratedPrompt(prompt);
      
      // Step 2: Generate image
      const result = await generateAdImage(prompt, businessId);
      
      if (result.success && result.imageUrl) {
        setGeneratedImage(result.imageUrl);
        setSuccess('Advertisement generated successfully!');
        
        // Step 3: Save to history
        const creative = saveCreativeHistory({
          businessId,
          prompt,
          imageUrl: result.imageUrl,
          options
        });
        
        // Update history display
        setHistory(prev => [creative, ...prev]);
      } else {
        throw new Error(result.error || 'Failed to generate image');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed');
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = (creativeId: string) => {
    deleteCreative(businessId, creativeId);
    setHistory(prev => prev.filter(c => c.id !== creativeId));
  };

  const toggleSelection = (type: 'products' | 'services' | 'valueProps', name: string) => {
    const key = type === 'products' ? 'selectedProducts' : 
                type === 'services' ? 'selectedServices' : 'selectedValueProps';
    
    setOptions(prev => ({
      ...prev,
      [key]: prev[key].includes(name)
        ? prev[key].filter(n => n !== name)
        : [...prev[key], name]
    }));
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!business) {
    return (
      <div className="p-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Business not found</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2 flex items-center justify-center gap-3">
            <Sparkles className="h-10 w-10 text-primary" />
            AI Creative Generation
          </h1>
          <p className="text-muted-foreground text-lg">
            Automatically generate professional advertisements for {business.name}
          </p>
        </div>

        {/* Main Form Card - Centered */}
        <div className="space-y-6">
          {/* Ad Configuration */}
          <Card>
            <CardHeader>
              <CardTitle>Advertisement Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Ad Type */}
              <div>
                <label className="text-sm font-medium mb-2 block">Ad Type</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {(['product', 'service', 'brand', 'promotional'] as const).map(type => (
                    <Button
                      key={type}
                      variant={options.adType === type ? 'default' : 'outline'}
                      onClick={() => setOptions(prev => ({ ...prev, adType: type }))}
                      className="capitalize"
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Style */}
              <div>
                <label className="text-sm font-medium mb-2 block">Visual Style</label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  {(['modern', 'minimalist', 'bold', 'elegant', 'playful'] as const).map(style => (
                    <Button
                      key={style}
                      variant={options.style === style ? 'default' : 'outline'}
                      onClick={() => setOptions(prev => ({ ...prev, style }))}
                      className="capitalize"
                    >
                      {style}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Color Scheme */}
              <div>
                <label className="text-sm font-medium mb-2 block">Color Scheme</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {(['brand', 'vibrant', 'muted', 'monochrome'] as const).map(color => (
                    <Button
                      key={color}
                      variant={options.colorScheme === color ? 'default' : 'outline'}
                      onClick={() => setOptions(prev => ({ ...prev, colorScheme: color }))}
                      className="capitalize"
                    >
                      {color}
                    </Button>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Products Selection - Horizontal Scrollable */}
              {business.entities.products.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Select Products ({options.selectedProducts.length} selected)
                  </label>
                  <div className="relative">
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                      {business.entities.products.map(product => (
                        <Badge
                          key={product.name}
                          variant={options.selectedProducts.includes(product.name) ? 'default' : 'outline'}
                          className="cursor-pointer whitespace-nowrap flex-shrink-0 px-4 py-2"
                          onClick={() => toggleSelection('products', product.name)}
                        >
                          {product.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Services Selection - Horizontal Scrollable */}
              {business.entities.services.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Select Services ({options.selectedServices.length} selected)
                  </label>
                  <div className="relative">
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                      {business.entities.services.map(service => (
                        <Badge
                          key={service.name}
                          variant={options.selectedServices.includes(service.name) ? 'default' : 'outline'}
                          className="cursor-pointer whitespace-nowrap flex-shrink-0 px-4 py-2"
                          onClick={() => toggleSelection('services', service.name)}
                        >
                          {service.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Value Props Selection - Horizontal Scrollable */}
              {business.entities.value_propositions.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Select Selling Points ({options.selectedValueProps.length} selected)
                  </label>
                  <div className="relative">
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                      {business.entities.value_propositions.map(vp => (
                        <Badge
                          key={vp.name}
                          variant={options.selectedValueProps.includes(vp.name) ? 'default' : 'outline'}
                          className="cursor-pointer whitespace-nowrap flex-shrink-0 px-4 py-2"
                          onClick={() => toggleSelection('valueProps', vp.name)}
                        >
                          {vp.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Generate Button - Prominent */}
          <div className="flex justify-center pt-4">
            <Button
              onClick={handleGenerate}
              disabled={generating}
              size="lg"
              className="w-full max-w-md h-14 text-lg"
            >
              {generating ? (
                <>
                  <Loader2 className="h-6 w-6 mr-3 animate-spin" />
                  Generating Advertisement...
                </>
              ) : (
                <>
                  <Sparkles className="h-6 w-6 mr-3" />
                  Generate Advertisement
                </>
              )}
            </Button>
          </div>

          {/* Status Messages */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="border-green-500 bg-green-50">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-600">{success}</AlertDescription>
            </Alert>
          )}

          {/* Generated Result - Centered */}
          {generatedImage && (
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="text-center">Generated Advertisement</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative aspect-square max-w-lg mx-auto rounded-lg overflow-hidden bg-muted shadow-xl">
                  <Image
                    src={generatedImage}
                    alt="Generated Advertisement"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex gap-3 justify-center">
                  <Button asChild size="lg">
                    <a href={generatedImage} download>
                      <Download className="h-5 w-5 mr-2" />
                      Download
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setGeneratedImage(null)}
                  >
                    <RefreshCw className="h-5 w-5 mr-2" />
                    Generate New
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Generated Prompt - Collapsible */}
          {generatedPrompt && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-center">AI Prompt (Auto-Generated)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">{generatedPrompt}</p>
              </CardContent>
            </Card>
          )}

          {/* History - Horizontal Scrollable */}
          {history.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2">
                  <ImageIcon className="h-5 w-5" />
                  Recent Creatives ({history.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                  {history.slice(0, 10).map(creative => (
                    <div key={creative.id} className="flex-shrink-0 w-48 border rounded-lg p-3 space-y-2">
                      <div className="relative aspect-square rounded overflow-hidden bg-muted">
                        <Image
                          src={creative.imageUrl}
                          alt="Creative"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {new Date(creative.createdAt).toLocaleDateString()}
                        </span>
                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            asChild
                          >
                            <a href={creative.imageUrl} download>
                              <Download className="h-3 w-3" />
                            </a>
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDelete(creative.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
