'use client';

import { use, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { trendsenseApi } from "@/lib/trendsense-api";

export default function TrendSenseApiTestPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  const [results, setResults] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const testEndpoint = async (name: string, apiCall: () => Promise<any>) => {
    setLoading(prev => ({ ...prev, [name]: true }));
    try {
      const data = await apiCall();
      setResults(prev => ({ ...prev, [name]: { success: true, data } }));
    } catch (error) {
      setResults(prev => ({ 
        ...prev, 
        [name]: { 
          success: false, 
          error: error instanceof Error ? error.message : 'Unknown error' 
        } 
      }));
    } finally {
      setLoading(prev => ({ ...prev, [name]: false }));
    }
  };

  const tests = [
    {
      name: 'Health Check',
      call: () => trendsenseApi.health.check(),
    },
    {
      name: 'Dashboard Summary',
      call: () => trendsenseApi.dashboard.getSummary(),
    },
    {
      name: 'Signal Statistics',
      call: () => trendsenseApi.signals.getStats({ business_id: businessId }),
    },
    {
      name: 'Signals List',
      call: () => trendsenseApi.signals.list({ business_id: businessId, limit: 5 }),
    },
    {
      name: 'Clusters',
      call: () => trendsenseApi.clustering.getClusters({ business_id: businessId, limit: 5 }),
    },
    {
      name: 'Forecasts',
      call: () => trendsenseApi.forecasting.list({ business_id: businessId, limit: 5 }),
    },
    {
      name: 'Opportunities',
      call: () => trendsenseApi.opportunities.getHighPriority({ business_id: businessId, limit: 5 }),
    },
  ];

  const testAll = async () => {
    for (const test of tests) {
      await testEndpoint(test.name, test.call);
    }
  };

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">TrendSense API Test</h1>
        <p className="text-muted-foreground">Test all TrendSense API endpoints</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>API Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div>
              <span className="font-medium">Base URL: </span>
              <code className="bg-muted px-2 py-1 rounded">
                {process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'}
              </code>
            </div>
            <div>
              <span className="font-medium">Business ID: </span>
              <code className="bg-muted px-2 py-1 rounded">{businessId}</code>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button onClick={testAll}>Test All Endpoints</Button>
        {tests.map(test => (
          <Button
            key={test.name}
            variant="outline"
            onClick={() => testEndpoint(test.name, test.call)}
            disabled={loading[test.name]}
          >
            {loading[test.name] ? 'Testing...' : test.name}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {tests.map(test => {
          const result = results[test.name];
          if (!result) return null;

          return (
            <Card key={test.name}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{test.name}</CardTitle>
                  <Badge variant={result.success ? "default" : "destructive"}>
                    {result.success ? "Success" : "Failed"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <pre className="bg-muted p-4 rounded text-xs overflow-auto max-h-96">
                  {JSON.stringify(result.success ? result.data : result.error, null, 2)}
                </pre>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
