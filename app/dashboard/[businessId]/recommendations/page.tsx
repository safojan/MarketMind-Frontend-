"use client";

import { use, useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Loader2, 
  Sparkles, 
  TrendingUp, 
  RefreshCw, 
  AlertCircle,
  Target,
  BarChart3,
  DollarSign,
  MousePointerClick,
  ShoppingCart,
  Info
} from "lucide-react";
import { apiClient } from "@/lib/api-client";

export default function RecommendationsPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  const [rawData, setRawData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showDebug, setShowDebug] = useState(false);

  useEffect(() => {
    loadRecommendations();
  }, [businessId]);

  const loadRecommendations = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.getRecommendations(Number(businessId));
      console.log('[Recommendations] API response:', response);
      setRawData(response);
    } catch (err) {
      console.error('[Recommendations] Error:', err);
      setError(err instanceof Error ? err.message : "Failed to load recommendations");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[60vh]">
        <div className="text-center">
          <div className="relative">
            <Sparkles className="h-16 w-16 text-primary mx-auto mb-4 animate-pulse" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          </div>
          <h3 className="text-lg font-semibold mb-2">Analyzing Your Business</h3>
          <p className="text-sm text-muted-foreground">
            Our AI is generating personalized recommendations...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
        <Button onClick={loadRecommendations} className="mt-4">
          <RefreshCw className="h-4 w-4 mr-2" />
          Try Again
        </Button>
      </div>
    );
  }

  // Extract benchmarks from the response
  const benchmarkData = rawData?.data?.benchmarkData?.overall || rawData?.data?.metrics || {};
  const industry = rawData?.data?.industry || 'Your Industry';
  const location = rawData?.data?.location || '';
  
  // Extract campaign goals
  const campaignPlan = rawData?.data?.campaignPlan || [];
  
  // Group goals by priority and remove duplicates
  const uniqueGoals = new Map();
  campaignPlan.forEach((goal: any) => {
    const key = `${goal.goalName}-${goal.priority}`;
    if (!uniqueGoals.has(key)) {
      uniqueGoals.set(key, goal);
    }
  });
  
  const goals = Array.from(uniqueGoals.values());
  const criticalGoals = goals.filter((g: any) => g.priority === 'Critical').slice(0, 3);
  const highGoals = goals.filter((g: any) => g.priority === 'High').slice(0, 3);
  const mediumGoals = goals.filter((g: any) => g.priority === 'Medium').slice(0, 2);

  // Format percentage values
  const formatPercent = (value: any) => {
    if (!value) return 'N/A';
    const num = parseFloat(value);
    if (isNaN(num)) return value;
    return `${(num * 100).toFixed(2)}%`;
  };

  // Format currency values (without $ sign for international support)
  const formatCurrency = (value: any) => {
    if (!value) return 'N/A';
    const num = parseFloat(value);
    if (isNaN(num)) return value;
    return num.toFixed(2);
  };

  const hasBenchmarks = Object.keys(benchmarkData).length > 0;
  const hasGoals = goals.length > 0;

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Marketing Insights</h1>
              <p className="text-muted-foreground">
                {industry} {location && `• ${location}`}
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={loadRecommendations} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          {rawData && (
            <Button onClick={() => setShowDebug(!showDebug)} variant="ghost" size="sm">
              <Info className="h-4 w-4 mr-2" />
              {showDebug ? 'Hide' : 'Debug'}
            </Button>
          )}
        </div>
      </div>

      {/* Debug Panel */}
      {showDebug && rawData && (
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            <pre className="text-xs bg-muted p-3 rounded overflow-auto max-h-96 mt-2">
              {JSON.stringify(rawData, null, 2)}
            </pre>
          </AlertDescription>
        </Alert>
      )}

      {/* SECTION 1: Industry Benchmarks (TOP PRIORITY) */}
      {hasBenchmarks && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">Industry Standards</h2>
          </div>
          <p className="text-muted-foreground">
            Average performance metrics for {industry}. Use these as targets for your campaigns.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* CTR - Click Through Rate */}
            {benchmarkData.avgCTR && (
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <MousePointerClick className="h-5 w-5 text-blue-600" />
                    </div>
                    <Badge variant="outline" className="text-xs">Industry Avg</Badge>
                  </div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-1">
                    Click-Through Rate
                  </h3>
                  <p className="text-3xl font-bold text-primary mb-1">
                    {formatPercent(benchmarkData.avgCTR)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    How often people click your ads
                  </p>
                </CardContent>
              </Card>
            )}

            {/* CPC - Cost Per Click */}
            {benchmarkData.avgCPC && (
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                      <DollarSign className="h-5 w-5 text-green-600" />
                    </div>
                    <Badge variant="outline" className="text-xs">Industry Avg</Badge>
                  </div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-1">
                    Cost Per Click
                  </h3>
                  <p className="text-3xl font-bold text-primary mb-1">
                    {formatCurrency(benchmarkData.avgCPC)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Average cost for each click
                  </p>
                </CardContent>
              </Card>
            )}

            {/* CVR - Conversion Rate */}
            {benchmarkData.avgCVR && (
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
                      <ShoppingCart className="h-5 w-5 text-purple-600" />
                    </div>
                    <Badge variant="outline" className="text-xs">Industry Avg</Badge>
                  </div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-1">
                    Conversion Rate
                  </h3>
                  <p className="text-3xl font-bold text-primary mb-1">
                    {formatPercent(benchmarkData.avgCVR)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    How often clicks become sales
                  </p>
                </CardContent>
              </Card>
            )}

            {/* CPA - Cost Per Acquisition */}
            {benchmarkData.avgCPA && (
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="h-10 w-10 rounded-lg bg-orange-100 flex items-center justify-center">
                      <BarChart3 className="h-5 w-5 text-orange-600" />
                    </div>
                    <Badge variant="outline" className="text-xs">Industry Avg</Badge>
                  </div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-1">
                    Cost Per Acquisition
                  </h3>
                  <p className="text-3xl font-bold text-primary mb-1">
                    {formatCurrency(benchmarkData.avgCPA)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Average cost to get a customer
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {benchmarkData.confidenceLevel && (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <span className="font-medium">Data Confidence: {(parseFloat(benchmarkData.confidenceLevel) * 100).toFixed(0)}%</span>
                {benchmarkData.sampleSize && ` • Based on ${benchmarkData.sampleSize} data points`}
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}

      {/* SECTION 2: Recommended Goals */}
      {hasGoals && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">Your Action Plan</h2>
          </div>
          <p className="text-muted-foreground">
            Focus on these goals to improve your marketing performance.
          </p>

          {/* Critical Priority Goals */}
          {criticalGoals.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-red-700 flex items-center gap-2 bg-red-50 px-3 py-2 rounded-lg border border-red-200">
                <span className="h-2 w-2 rounded-full bg-red-600"></span>
                Critical Priority
              </h3>
              <div className="flex flex-wrap gap-3">
                {criticalGoals.map((goal: any, index: number) => (
                  <Card key={index} className="flex-1 min-w-[280px] border-2 border-red-300 bg-gradient-to-br from-red-50 to-white shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-2 mb-3">
                        <div className="h-8 w-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                          <Target className="h-4 w-4 text-red-600" />
                        </div>
                        <h4 className="font-semibold text-sm text-gray-900 leading-tight">{goal.goalName}</h4>
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between items-center p-2 bg-white rounded border border-red-100">
                          <span className="text-gray-600">Target:</span>
                          <span className="font-semibold text-gray-900">{goal.details?.targetValue || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded border border-red-100">
                          <span className="text-gray-600">Change:</span>
                          <span className="font-semibold text-green-700">{goal.details?.requiredChange || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded border border-red-100">
                          <span className="text-gray-600">Timeline:</span>
                          <span className="font-semibold text-gray-900">{goal.details?.timeframe || 'N/A'}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* High Priority Goals */}
          {highGoals.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-orange-700 flex items-center gap-2 bg-orange-50 px-3 py-2 rounded-lg border border-orange-200">
                <span className="h-2 w-2 rounded-full bg-orange-600"></span>
                High Priority
              </h3>
              <div className="flex flex-wrap gap-3">
                {highGoals.map((goal: any, index: number) => (
                  <Card key={index} className="flex-1 min-w-[280px] border-2 border-orange-300 bg-gradient-to-br from-orange-50 to-white shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-2 mb-3">
                        <div className="h-8 w-8 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
                          <Target className="h-4 w-4 text-orange-600" />
                        </div>
                        <h4 className="font-semibold text-sm text-gray-900 leading-tight">{goal.goalName}</h4>
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between items-center p-2 bg-white rounded border border-orange-100">
                          <span className="text-gray-600">Target:</span>
                          <span className="font-semibold text-gray-900">{goal.details?.targetValue || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded border border-orange-100">
                          <span className="text-gray-600">Change:</span>
                          <span className="font-semibold text-green-700">{goal.details?.requiredChange || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded border border-orange-100">
                          <span className="text-gray-600">Timeline:</span>
                          <span className="font-semibold text-gray-900">{goal.details?.timeframe || 'N/A'}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Medium Priority Goals */}
          {mediumGoals.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-blue-700 flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg border border-blue-200">
                <span className="h-2 w-2 rounded-full bg-blue-600"></span>
                Medium Priority
              </h3>
              <div className="flex flex-wrap gap-3">
                {mediumGoals.map((goal: any, index: number) => (
                  <Card key={index} className="flex-1 min-w-[280px] border-2 border-blue-300 bg-gradient-to-br from-blue-50 to-white shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-2 mb-3">
                        <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <Target className="h-4 w-4 text-blue-600" />
                        </div>
                        <h4 className="font-semibold text-sm text-gray-900 leading-tight">{goal.goalName}</h4>
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between items-center p-2 bg-white rounded border border-blue-100">
                          <span className="text-gray-600">Target:</span>
                          <span className="font-semibold text-gray-900">{goal.details?.targetValue || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded border border-blue-100">
                          <span className="text-gray-600">Change:</span>
                          <span className="font-semibold text-green-700">{goal.details?.requiredChange || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded border border-blue-100">
                          <span className="text-gray-600">Timeline:</span>
                          <span className="font-semibold text-gray-900">{goal.details?.timeframe || 'N/A'}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Empty State */}
      {!hasBenchmarks && !hasGoals && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center mb-4">
              <Sparkles className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Recommendations Yet</h3>
            <p className="text-muted-foreground text-center max-w-md mb-6">
              We're still analyzing your business. Click the button below to generate personalized marketing insights.
            </p>
            <Button onClick={loadRecommendations} size="lg">
              <Sparkles className="h-4 w-4 mr-2" />
              Generate Recommendations
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
