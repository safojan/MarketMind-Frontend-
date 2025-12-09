"use client";

import { use, useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Globe,
  MapPin,
  Mail,
  Phone,
  Loader2,
  Package,
  Briefcase,
  Sparkles,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { apiClient } from "@/lib/api-client";
import type { Business } from "@/lib/types";

export default function BusinessProfilePage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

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
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadBusiness();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!business) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Building2 className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold">Business not found</h2>
        </div>
      </div>
    );
  }

  const activeCrawl = business.recent_crawls?.[0];
  const isProcessing = activeCrawl && (activeCrawl.status === "processing" || activeCrawl.status === "queued");

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">{business.name}</h1>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Badge variant="secondary">{business.industry}</Badge>
            {business.business_category && (
              <Badge variant="outline">{business.business_category}</Badge>
            )}
          </div>
        </div>
        <Button onClick={handleRefresh} disabled={refreshing} variant="outline">
          <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {/* Scraping Status */}
      {isProcessing && activeCrawl && (
        <Alert>
          <Loader2 className="h-4 w-4 animate-spin" />
          <AlertDescription>
            <div className="space-y-2">
              <p className="font-medium">Extracting business data from website...</p>
              <Progress value={activeCrawl.progress || 0} className="h-2" />
              <p className="text-xs text-muted-foreground">
                {activeCrawl.completed_urls || 0} of {activeCrawl.total_urls || 0} pages processed
              </p>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Business Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Business Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Description</p>
            <p className="leading-relaxed">{business.description}</p>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {business.website_url && (
              <div className="flex items-start gap-3">
                <Globe className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">Website</p>
                  <a
                    href={business.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline flex items-center gap-1 truncate"
                  >
                    {business.website_url}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            )}

            {business.email && (
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-sm text-muted-foreground">{business.email}</p>
                </div>
              </div>
            )}

            {business.phone_number && (
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-sm text-muted-foreground">{business.phone_number}</p>
                </div>
              </div>
            )}

            {(business.city || business.country) && (
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Location</p>
                  <p className="text-sm text-muted-foreground">
                    {[business.city, business.state, business.country].filter(Boolean).join(", ")}
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Entity Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{business.entities.products.length}</div>
            <p className="text-xs text-muted-foreground">Extracted from website</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Services</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{business.entities.services.length}</div>
            <p className="text-xs text-muted-foreground">Extracted from website</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Value Propositions</CardTitle>
            <Sparkles className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{business.entities.value_propositions.length}</div>
            <p className="text-xs text-muted-foreground">Unique selling points</p>
          </CardContent>
        </Card>
      </div>

      {/* Value Propositions */}
      {business.entities.value_propositions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Value Propositions
            </CardTitle>
            <CardDescription>Key selling points and unique offerings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {business.entities.value_propositions.map((vp, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg border bg-muted/50">
                  <div className="flex-1">
                    <p className="font-medium">{vp.name}</p>
                    {vp.description && (
                      <p className="text-sm text-muted-foreground mt-1">{vp.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
