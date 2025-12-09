'use client';

import { use, useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  RefreshCw, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  TrendingUp,
  Zap,
  BarChart3,
  Loader2
} from 'lucide-react';
import { apiClient } from "@/lib/api-client";
import { 
  generateBusinessSignals, 
  ingestBusinessSignals, 
  analyzeBusinessTrends,
  integrateBusinessWithTrendSense,
  getBusinessInsights
} from "@/lib/business-to-trendsense";
import type { Business } from "@/lib/types";

export default function TrendSenseSyncPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [syncResult, setSyncResult] = useState<any>(null);
  const [insights, setInsights] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBusiness();
    loadInsights();
  }, [businessId]);

  const loadBusiness = async () => {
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
  };

  const loadInsights = async () => {
    try {
      const result = await getBusinessInsights(businessId);
      if (result.success) {
        setInsights(result);
      }
    } catch (err) {
      console.error('Failed to load insights:', err);
    }
  };

  const handleSync = async () => {
    if (!business) return;
    
    setSyncing(true);
    setError(null);
    setSyncResult(null);
    
    try {
      const result = await integrateBusinessWithTrendSense(business);
      setSyncResult(result);
      
      // Reload insights after sync
      setTimeout(() => {
        loadInsights();
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sync failed');
    } finally {
      setSyncing(false);
    }
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setError(null);
    
    try {
      const result = await analyzeBusinessTrends(businessId);
      if (result.success) {
        setSyncResult((prev: any) => ({ ...prev, analysis: result }));
        loadInsights();
      } else {
        setError(result.error || 'Analysis failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setAnalyzing(false);
    }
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

  const signalCount = 
    1 + // Industry signal
    business.entities.products.length +
    business.entities.services.length +
    business.entities.value_propositions.length;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Sync with TrendSense</h1>
        <p className="text-muted-foreground">
          Connect your business data to TrendSense for market intelligence and trend analysis
        </p>
      </div>

      {/* Business Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Business Data Summary</CardTitle>
          <CardDescription>Data that will be synced to TrendSense</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-muted-foreground">Business</div>
              <div className="text-2xl font-bold">{business.name}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Industry</div>
              <div className="text-2xl font-bold">{business.industry}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Products</div>
              <div className="text-2xl font-bold">{business.entities.products.length}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Services</div>
              <div className="text-2xl font-bold">{business.entities.services.length}</div>
            </div>
          </div>
          
          <Separator />
          
          <div>
            <div className="text-sm font-medium mb-2">Signals to Generate</div>
            <div className="text-3xl font-bold text-primary">{signalCount}</div>
            <p className="text-sm text-muted-foreground mt-1">
              Market signals will be created from your business data
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Sync Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Sync Actions</CardTitle>
          <CardDescription>Generate signals and analyze trends</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Button 
              onClick={handleSync} 
              disabled={syncing || analyzing}
              size="lg"
            >
              {syncing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Syncing...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Sync to TrendSense
                </>
              )}
            </Button>
            
            {syncResult && (
              <Button 
                onClick={handleAnalyze} 
                disabled={syncing || analyzing}
                variant="outline"
                size="lg"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Trigger Analysis
                  </>
                )}
              </Button>
            )}
          </div>
          
          <p className="text-sm text-muted-foreground">
            This will generate {signalCount} market signals from your business data and send them to TrendSense for analysis.
          </p>
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Sync Results */}
      {syncResult && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {syncResult.signals_ingested > 0 ? (
                <CheckCircle2 className="h-5 w-5 text-green-500" />
              ) : (
                <XCircle className="h-5 w-5 text-red-500" />
              )}
              Sync {syncResult.signals_ingested > 0 ? 'Complete' : 'Failed'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-sm text-muted-foreground">Signals Generated</div>
                <div className="text-2xl font-bold">{syncResult.signals_generated}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Successfully Ingested</div>
                <div className="text-2xl font-bold text-green-500">{syncResult.signals_ingested}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Failed</div>
                <div className="text-2xl font-bold text-red-500">{syncResult.signals_failed}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
                <div className="text-2xl font-bold">
                  {syncResult.signals_generated > 0 
                    ? ((syncResult.signals_ingested / syncResult.signals_generated) * 100).toFixed(0)
                    : 0}%
                </div>
              </div>
            </div>
            
            {/* Error Details */}
            {syncResult.signals_failed > 0 && (
              <>
                <Separator />
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    <div className="space-y-2">
                      <p className="font-medium">Failed to ingest signals. Common causes:</p>
                      <ul className="list-disc list-inside text-sm space-y-1">
                        <li>TrendSense backend not running on port 8000</li>
                        <li>Backend API endpoint not available</li>
                        <li>Network connectivity issues</li>
                        <li>Invalid signal format</li>
                      </ul>
                      <p className="text-sm mt-2">
                        Check browser console for detailed errors or visit the API Test page.
                      </p>
                    </div>
                  </AlertDescription>
                </Alert>
              </>
            )}
            
            {syncResult.analysis && (
              <>
                <Separator />
                <div>
                  <div className="text-sm font-medium mb-3">Analysis Results</div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="border rounded-lg p-3">
                      <div className="text-sm text-muted-foreground">Clusters Found</div>
                      <div className="text-xl font-bold">
                        {syncResult.analysis.clusters?.clusters?.length || 0}
                      </div>
                    </div>
                    <div className="border rounded-lg p-3">
                      <div className="text-sm text-muted-foreground">Opportunities</div>
                      <div className="text-xl font-bold">
                        {syncResult.analysis.opportunities?.opportunities?.length || 0}
                      </div>
                    </div>
                    <div className="border rounded-lg p-3">
                      <div className="text-sm text-muted-foreground">Forecasts</div>
                      <div className="text-xl font-bold">
                        {syncResult.analysis.forecasts?.forecasts?.length || 0}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Current Insights */}
      {insights && insights.success && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Current Insights
            </CardTitle>
            <CardDescription>Latest TrendSense data for your business</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-sm text-muted-foreground">Total Signals</div>
                <div className="text-2xl font-bold">{insights.signals?.total_count || 0}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Active Clusters</div>
                <div className="text-2xl font-bold">{insights.clusters?.clusters?.length || 0}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Opportunities</div>
                <div className="text-2xl font-bold">{insights.opportunities?.opportunities?.length || 0}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Avg Signal Strength</div>
                <div className="text-2xl font-bold">
                  {insights.signals?.average_signal_strength?.toFixed(2) || '0.00'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Next Steps */}
      <Card>
        <CardHeader>
          <CardTitle>Next Steps</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                1
              </div>
              <div>
                <div className="font-medium">Sync Your Data</div>
                <div className="text-sm text-muted-foreground">
                  Click "Sync to TrendSense" to send your business data
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                2
              </div>
              <div>
                <div className="font-medium">Trigger Analysis</div>
                <div className="text-sm text-muted-foreground">
                  Run clustering and forecasting on your signals
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                3
              </div>
              <div>
                <div className="font-medium">View Insights</div>
                <div className="text-sm text-muted-foreground">
                  Check Trends, Forecasting, and Opportunities pages for results
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
