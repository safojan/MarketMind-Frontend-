"use client";

import { use, useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Package, Briefcase, ExternalLink } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import type { Business } from "@/lib/types";

// Product Image Component with CORS handling
function ProductImage({ src, alt }: { src: string; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src);
  const [error, setError] = useState(false);
  const [useProxy, setUseProxy] = useState(false);

  const handleError = () => {
    if (!useProxy) {
      // First try: use proxy
      setUseProxy(true);
      setImgSrc(`/api/image-proxy?url=${encodeURIComponent(src)}`);
    } else {
      // Second try failed: show placeholder
      setError(true);
    }
  };

  if (error) {
    return (
      <div className="aspect-video bg-muted flex items-center justify-center">
        <Package className="h-12 w-12 text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="aspect-video bg-muted relative overflow-hidden">
      <img
        src={imgSrc}
        alt={alt}
        className="object-cover w-full h-full"
        onError={handleError}
        crossOrigin="anonymous"
      />
    </div>
  );
}

export default function ProductsServicesPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBusiness();
  }, [businessId]);

  const loadBusiness = async () => {
    try {
      const response = await apiClient.getBusiness(Number(businessId));
      if (response.success) {
        setBusiness(response.business);
      }
    } catch (error) {
      console.error("Failed to load business:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!business) {
    return null;
  }

  const products = business.entities.products || [];
  const services = business.entities.services || [];

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Products & Services</h1>
        <p className="text-muted-foreground">
          Extracted offerings from {business.name}
        </p>
      </div>

      <Tabs defaultValue="products" className="space-y-6">
        <TabsList>
          <TabsTrigger value="products">
            Products ({products.length})
          </TabsTrigger>
          <TabsTrigger value="services">
            Services ({services.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-4">
          {products.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Package className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No products found</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((product, index) => (
                <Card key={index} className="overflow-hidden">
                  {product.metadata?.imageUrl && (
                    <ProductImage 
                      src={product.metadata.imageUrl} 
                      alt={product.name} 
                    />
                  )}
                  <CardHeader>
                    <CardTitle className="text-base line-clamp-2">{product.name}</CardTitle>
                    {product.price && (
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">
                          {product.currency} {product.price}
                        </Badge>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent>
                    {product.description && (
                      <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
                        {product.description}
                      </p>
                    )}
                    {product.source_url && (
                      <a
                        href={product.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline flex items-center gap-1"
                      >
                        View source
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="services" className="space-y-4">
          {services.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No services found</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-base">{service.name}</CardTitle>
                    {service.price && (
                      <Badge variant="secondary" className="w-fit">
                        {service.currency} {service.price}
                      </Badge>
                    )}
                  </CardHeader>
                  <CardContent>
                    {service.description && (
                      <p className="text-sm text-muted-foreground mb-3">
                        {service.description}
                      </p>
                    )}
                    {service.source_url && (
                      <a
                        href={service.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline flex items-center gap-1"
                      >
                        View source
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
