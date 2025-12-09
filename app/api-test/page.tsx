"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";

export default function ApiTestPage() {
  const [status, setStatus] = useState<"idle" | "testing" | "success" | "error">("idle");
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string>("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5500/api";

  const testConnection = async () => {
    setStatus("testing");
    setError("");
    setResult(null);

    try {
      // Test 1: Health check
      const healthResponse = await fetch(`${API_URL.replace('/api', '')}/health`);
      const healthData = await healthResponse.json();
      
      if (!healthResponse.ok) {
        throw new Error(`Health check failed: ${healthResponse.statusText}`);
      }

      // Test 2: Get businesses
      const businessesResponse = await fetch(`${API_URL}/onboarding/businesses`);
      const businessesData = await businessesResponse.json();

      setResult({
        health: healthData,
        businesses: businessesData,
        apiUrl: API_URL,
      });
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setStatus("error");
    }
  };

  return (
    <div className="container mx-auto max-w-4xl py-12">
      <Card>
        <CardHeader>
          <CardTitle>API Connection Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              <strong>API URL:</strong> {API_URL}
            </p>
            <p className="text-sm text-muted-foreground">
              Make sure your backend is running on port 5500
            </p>
          </div>

          <Button onClick={testConnection} disabled={status === "testing"}>
            {status === "testing" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Test API Connection
          </Button>

          {status === "success" && (
            <Alert className="border-green-500 bg-green-50">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription>
                <strong className="text-green-600">Connection Successful!</strong>
                <pre className="mt-2 overflow-auto rounded bg-white p-2 text-xs">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </AlertDescription>
            </Alert>
          )}

          {status === "error" && (
            <Alert variant="destructive">
              <XCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Connection Failed</strong>
                <p className="mt-2">{error}</p>
                <div className="mt-4 space-y-2 text-sm">
                  <p>Troubleshooting steps:</p>
                  <ul className="list-inside list-disc space-y-1">
                    <li>Make sure your backend server is running</li>
                    <li>Check if it's running on port 5500</li>
                    <li>Verify CORS is enabled in your backend</li>
                    <li>Check the .env file has NEXT_PUBLIC_API_URL set</li>
                  </ul>
                </div>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
