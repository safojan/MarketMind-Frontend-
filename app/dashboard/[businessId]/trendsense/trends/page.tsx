'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info, Loader2 } from 'lucide-react';
import { trendsenseApi } from "@/lib/trendsense-api";
import { sanitizeBusinessId } from "@/lib/business-to-trendsense";
import { apiClient } from "@/lib/api-client";
import type { Cluster, ClustersResponse } from "@/lib/trendsense-types";
import type { Business } from "@/lib/types";

export default function TrendsPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  const sanitizedBusinessId = sanitizeBusinessId(businessId);
  
  const [business, setBusiness] = useState<Business | null>(null);
  const [clusters, setClusters] = useState<Cluster[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBusinessAndClusters();
  }, [businessId]);

  async function loadBusinessAndClusters() {
    try {
      // Load business info
      const businessResponse = await apiClient.getBusiness(Number(businessId));
      if (businessResponse.success) {
        setBusiness(businessResponse.business);
      }

      // Load clusters for this specific business
      const data = await trendsenseApi.clustering.getClusters({ 
        business_id: sanitizedBusinessId, 
        limit: 50 
      });
      
      const response = data as ClustersResponse;
      setClusters(response.clusters || []);
    } catch (err) {
      if (err instanceof Error && !err.message.includes('Not Found')) {
        setError(err.message);
      } else {
        setClusters([]);
      }
    } finally {
      setLoading(false);
    }
  }

  const getMomentumColor = (score: number) => {
    if (score >= 0.7) return 'text-green-500';
    if (score >= 0.4) return 'text-yellow-500';
    return 'text-red-500';
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Loading trend clusters for your business...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header with Business Context */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Trend Analysis</h1>
        <p className="text-muted-foreground">
          AI-powered clustering and momentum tracking for {business?.name || 'your business'}
        </p>
      </div>

      {/* Business Context Alert */}
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Showing trends for <span className="font-semibold">{business?.name || `Business ${businessId}`}</span> only.
          These clusters are generated from your business signals and market data.
        </AlertDescription>
      </Alert>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Clusters</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{clusters.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Signals</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {clusters.reduce((sum, c) => sum + c.metrics.signal_count, 0)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Strength</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {clusters.length > 0
                ? `${(clusters.reduce((sum, c) => sum + c.metrics.strength_score, 0) / clusters.length * 100).toFixed(0)}%`
                : '0%'}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">High Momentum</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-500">
              {clusters.filter((c) => c.metrics.momentum_score >= 0.7).length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Trend Clusters</CardTitle>
        </CardHeader>
        <CardContent>
          {clusters.length === 0 ? (
            <div className="text-center py-12">
              <div className="mb-6">
                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📊</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">No Trend Clusters Yet</h3>
                <p className="text-muted-foreground mb-2">
                  Trend clusters for <span className="font-medium">{business?.name || 'your business'}</span> will appear here once your data is analyzed.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  Clusters are generated automatically when signals are processed and patterns are detected.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild>
                  <Link href={`/dashboard/${businessId}/trendsense/sync`}>
                    Sync Business Data
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href={`/dashboard/${businessId}/trendsense/signals`}>
                    View Signals
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {clusters.map((cluster) => (
                <Card key={cluster.cluster_id} className="hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-base">
                      {cluster.cluster_name || cluster.representative_keywords.slice(0, 3).join(', ') || 'Unnamed Cluster'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {cluster.representative_keywords.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {cluster.representative_keywords.slice(0, 4).map((kw, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {kw}
                          </Badge>
                        ))}
                        {cluster.representative_keywords.length > 4 && (
                          <span className="text-xs text-muted-foreground">+{cluster.representative_keywords.length - 4} more</span>
                        )}
                      </div>
                    )}
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Signals:</span>
                        <span className="font-medium">{cluster.metrics.signal_count}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Strength:</span>
                        <span className="font-medium">{(cluster.metrics.strength_score * 100).toFixed(0)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Momentum:</span>
                        <span className={`font-medium ${getMomentumColor(cluster.metrics.momentum_score)}`}>
                          {cluster.metrics.momentum_score >= 0.7 ? '🔥 ' : cluster.metrics.momentum_score >= 0.4 ? '📈 ' : '📉 '}
                          {(cluster.metrics.momentum_score * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground pt-2 border-t">
                        Detected: {new Date(cluster.first_seen).toLocaleDateString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
