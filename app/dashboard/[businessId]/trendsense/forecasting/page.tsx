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
import type { Forecast, ForecastsResponse } from "@/lib/trendsense-types";
import type { Business } from "@/lib/types";

export default function ForecastingPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  const sanitizedBusinessId = sanitizeBusinessId(businessId);
  
  const [business, setBusiness] = useState<Business | null>(null);
  const [forecasts, setForecasts] = useState<Forecast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBusinessAndForecasts();
  }, [businessId]);

  async function loadBusinessAndForecasts() {
    try {
      // Load business info
      const businessResponse = await apiClient.getBusiness(Number(businessId));
      if (businessResponse.success) {
        setBusiness(businessResponse.business);
      }

      // Load forecasts for this specific business
      const data = await trendsenseApi.forecasting.list({ 
        business_id: sanitizedBusinessId, 
        limit: 50 
      });
      
      const response = data as ForecastsResponse;
      setForecasts(response.forecasts || []);
    } catch (err) {
      if (err instanceof Error && !err.message.includes('Not Found')) {
        setError(err.message);
      } else {
        setForecasts([]);
      }
    } finally {
      setLoading(false);
    }
  }

  const getTrendIcon = (direction: string) => {
    switch (direction) {
      case 'increasing': return '📈';
      case 'decreasing': return '📉';
      default: return '➡️';
    }
  };

  const getTrendColor = (direction: string) => {
    switch (direction) {
      case 'increasing': return 'text-green-500';
      case 'decreasing': return 'text-red-500';
      default: return 'text-yellow-500';
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Loading forecasts for your business...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Predictive Forecasting</h1>
        <p className="text-muted-foreground">
          AI-powered market trend predictions for {business?.name || 'your business'}
        </p>
      </div>

      {/* Business Context Alert */}
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Showing forecasts for <span className="font-semibold">{business?.name || `Business ${businessId}`}</span> only.
          Predictions are based on your business signals and market trends.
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Forecasts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{forecasts.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Confidence</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {forecasts.length > 0
                ? `${(forecasts.reduce((sum, f) => sum + f.confidence_score, 0) / forecasts.length * 100).toFixed(0)}%`
                : '0%'}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-green-500">Increasing</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-500">
              {forecasts.filter((f) => f.trend_direction === 'increasing').length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-red-500">Decreasing</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-500">
              {forecasts.filter((f) => f.trend_direction === 'decreasing').length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Market Forecasts</CardTitle>
        </CardHeader>
        <CardContent>
          {forecasts.length === 0 ? (
            <div className="text-center py-12">
              <div className="mb-6">
                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📈</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">No Forecasts Yet</h3>
                <p className="text-muted-foreground mb-2">
                  Forecasts for <span className="font-medium">{business?.name || 'your business'}</span> will appear here once enough data is collected.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  Forecasts are generated automatically when you have sufficient signal history.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild>
                  <Link href={`/dashboard/${businessId}/trendsense/sync`}>
                    Sync Business Data
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href={`/dashboard/${businessId}/trendsense/trends`}>
                    View Trends
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {forecasts.map((forecast) => {
                const predValue = forecast.predicted_value || forecast.forecast_value || 0;
                const lowerBound = forecast.confidence_interval?.lower || forecast.confidence_interval_lower || 0;
                const upperBound = forecast.confidence_interval?.upper || forecast.confidence_interval_upper || 0;
                const predDate = forecast.prediction_date || forecast.forecast_date || forecast.created_at;
                const topicName = forecast.topic_name || 'Market Trend';
                
                return (
                  <div key={forecast.forecast_id} className="border rounded-lg p-4 hover:border-primary/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">{getTrendIcon(forecast.trend_direction)}</span>
                          <span className="font-semibold">{topicName}</span>
                          <Badge variant="secondary" className={getTrendColor(forecast.trend_direction)}>
                            {forecast.trend_direction}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Forecast for {new Date(predDate).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">{predValue.toFixed(1)}%</div>
                        <div className="text-xs text-muted-foreground">
                          Range: {lowerBound.toFixed(1)}% - {upperBound.toFixed(1)}%
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Confidence: {(forecast.confidence_score * 100).toFixed(0)}%
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
