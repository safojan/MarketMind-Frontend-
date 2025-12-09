'use client';

import { use, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2, XCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function DiagnosticsPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  const [testing, setTesting] = useState(false);
  const [results, setResults] = useState<any>(null);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

  const runDiagnostics = async () => {
    setTesting(true);
    const diagnostics: any = {
      timestamp: new Date().toISOString(),
      tests: [],
    };

    // Test 1: Check if backend is reachable
    try {
      const response = await fetch(`${API_BASE_URL}/health`, { method: 'GET' });
      diagnostics.tests.push({
        name: 'Backend Health Check',
        status: response.ok ? 'pass' : 'fail',
        details: response.ok ? 'Backend is reachable' : `HTTP ${response.status}`,
        response: response.ok ? await response.json() : null,
      });
    } catch (error) {
      diagnostics.tests.push({
        name: 'Backend Health Check',
        status: 'fail',
        details: error instanceof Error ? error.message : 'Cannot reach backend',
        error: String(error),
      });
    }

    // Test 2: Check signals endpoint
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/signals?limit=1`, { method: 'GET' });
      diagnostics.tests.push({
        name: 'Signals Endpoint',
        status: response.ok ? 'pass' : 'fail',
        details: response.ok ? 'Signals endpoint accessible' : `HTTP ${response.status}`,
      });
    } catch (error) {
      diagnostics.tests.push({
        name: 'Signals Endpoint',
        status: 'fail',
        details: error instanceof Error ? error.message : 'Endpoint not accessible',
      });
    }

    // Test 3: Try to ingest a test signal
    try {
      const testSignal = {
        business_id: businessId,
        source: 'internal',
        signal_type: 'business_metric',
        topic_keywords: ['test', 'diagnostic'],
        raw_volume: 100,
        confidence_score: 0.9,
        geographic_scope: 'global',
        timestamp: new Date().toISOString(),
      };

      const response = await fetch(`${API_BASE_URL}/api/v1/signals/ingest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testSignal),
      });

      const responseText = await response.text();
      let responseData;
      try {
        responseData = JSON.parse(responseText);
      } catch {
        responseData = responseText;
      }

      diagnostics.tests.push({
        name: 'Signal Ingestion Test',
        status: response.ok ? 'pass' : 'fail',
        details: response.ok ? 'Successfully ingested test signal' : `HTTP ${response.status}`,
        request: testSignal,
        response: responseData,
      });
    } catch (error) {
      diagnostics.tests.push({
        name: 'Signal Ingestion Test',
        status: 'fail',
        details: error instanceof Error ? error.message : 'Ingestion failed',
        error: String(error),
      });
    }

    // Test 4: Check clustering endpoint
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/clustering/clusters?limit=1`, { method: 'GET' });
      diagnostics.tests.push({
        name: 'Clustering Endpoint',
        status: response.ok ? 'pass' : 'fail',
        details: response.ok ? 'Clustering endpoint accessible' : `HTTP ${response.status}`,
      });
    } catch (error) {
      diagnostics.tests.push({
        name: 'Clustering Endpoint',
        status: 'fail',
        details: error instanceof Error ? error.message : 'Endpoint not accessible',
      });
    }

    // Test 5: Check environment
    diagnostics.tests.push({
      name: 'Environment Configuration',
      status: 'info',
      details: {
        API_BASE_URL,
        businessId,
        timestamp: new Date().toISOString(),
      },
    });

    setResults(diagnostics);
    setTesting(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'fail':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-blue-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pass':
        return <Badge className="bg-green-500">Pass</Badge>;
      case 'fail':
        return <Badge variant="destructive">Fail</Badge>;
      default:
        return <Badge variant="secondary">Info</Badge>;
    }
  };

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">TrendSense Diagnostics</h1>
        <p className="text-muted-foreground">
          Test connectivity and troubleshoot integration issues
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Run Diagnostics</CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={runDiagnostics} disabled={testing} size="lg">
            {testing ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Running Tests...
              </>
            ) : (
              'Run All Tests'
            )}
          </Button>
        </CardContent>
      </Card>

      {results && (
        <>
          {/* Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Test Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Total Tests</div>
                  <div className="text-2xl font-bold">{results.tests.length}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Passed</div>
                  <div className="text-2xl font-bold text-green-500">
                    {results.tests.filter((t: any) => t.status === 'pass').length}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Failed</div>
                  <div className="text-2xl font-bold text-red-500">
                    {results.tests.filter((t: any) => t.status === 'fail').length}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Test Results */}
          <div className="space-y-4">
            {results.tests.map((test: any, index: number) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(test.status)}
                      <CardTitle className="text-base">{test.name}</CardTitle>
                    </div>
                    {getStatusBadge(test.status)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <div className="text-sm font-medium mb-1">Details:</div>
                    <div className="text-sm text-muted-foreground">
                      {typeof test.details === 'string' ? test.details : JSON.stringify(test.details, null, 2)}
                    </div>
                  </div>

                  {test.request && (
                    <div>
                      <div className="text-sm font-medium mb-1">Request:</div>
                      <pre className="bg-muted p-3 rounded text-xs overflow-auto">
                        {JSON.stringify(test.request, null, 2)}
                      </pre>
                    </div>
                  )}

                  {test.response && (
                    <div>
                      <div className="text-sm font-medium mb-1">Response:</div>
                      <pre className="bg-muted p-3 rounded text-xs overflow-auto">
                        {JSON.stringify(test.response, null, 2)}
                      </pre>
                    </div>
                  )}

                  {test.error && (
                    <Alert variant="destructive">
                      <AlertDescription>
                        <div className="text-sm">{test.error}</div>
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recommendations */}
          {results.tests.some((t: any) => t.status === 'fail') && (
            <Card>
              <CardHeader>
                <CardTitle>Troubleshooting Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      1
                    </div>
                    <div>
                      <div className="font-medium">Check Backend is Running</div>
                      <div className="text-sm text-muted-foreground">
                        Ensure TrendSense backend is running on port 8000
                      </div>
                      <code className="text-xs bg-muted px-2 py-1 rounded mt-1 inline-block">
                        curl http://localhost:8000/health
                      </code>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      2
                    </div>
                    <div>
                      <div className="font-medium">Verify Environment Variables</div>
                      <div className="text-sm text-muted-foreground">
                        Check that NEXT_PUBLIC_API_BASE_URL is set correctly
                      </div>
                      <code className="text-xs bg-muted px-2 py-1 rounded mt-1 inline-block">
                        NEXT_PUBLIC_API_BASE_URL={API_BASE_URL}
                      </code>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      3
                    </div>
                    <div>
                      <div className="font-medium">Check CORS Settings</div>
                      <div className="text-sm text-muted-foreground">
                        Backend must allow requests from localhost:3000
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      4
                    </div>
                    <div>
                      <div className="font-medium">Review Backend Logs</div>
                      <div className="text-sm text-muted-foreground">
                        Check backend console for error messages
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
