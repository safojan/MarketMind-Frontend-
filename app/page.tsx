"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Globe,
  Loader2,
  ArrowRight,
  AlertCircle,
  Sparkles,
  Building2,
} from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { normalizeUrl } from "@/lib/url-parser";
import { isFreshIngestResponse } from "@/lib/types";

export default function HomePage() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const handleSubmit = async () => {
    if (!url) return;

    setIsProcessing(true);
    setError(undefined);

    try {
      // Normalize URL
      const normalizedUrl = normalizeUrl(url);
      console.log("[Onboarding] Normalized URL:", normalizedUrl);

      // Ingest business (starts background scraping)
      const ingestResponse = await apiClient.ingestBusiness(normalizedUrl);
      console.log("[Onboarding] Ingest response:", ingestResponse);

      if (!ingestResponse.success) {
        throw new Error(ingestResponse.message || "Failed to ingest business");
      }

      let businessId: number;

      if (isFreshIngestResponse(ingestResponse)) {
        businessId = ingestResponse.business.business_id;
      } else {
        businessId = ingestResponse.business_id;
      }

      // Redirect to dashboard
      router.push(`/dashboard/${businessId}`);
    } catch (error) {
      console.error("[Onboarding] Error:", error);
      setError(error instanceof Error ? error.message : "An error occurred");
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-50">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Building2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Marketing AI</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto max-w-5xl px-4 py-24">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            AI-Powered Marketing Automation
          </div>
          <h1 className="mb-3 text-balance text-5xl font-bold tracking-tight lg:text-6xl">
            Transform Your Business
            <br />
            Into Marketing Intelligence
          </h1>
          <p className="text-pretty text-xl text-muted-foreground max-w-2xl mx-auto">
            Enter any business URL to automatically extract data, generate AI
            recommendations, and create Meta Ads audiences
          </p>
        </div>

        {/* URL Input Card */}
        <Card className="mx-auto max-w-2xl shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Globe className="h-6 w-6 text-primary" />
              Get Started
            </CardTitle>
            <CardDescription className="text-base">
              Paste any business website URL to begin the analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="url" className="text-base">
                Business Website URL
              </Label>
              <div className="flex gap-2">
                <Input
                  id="url"
                  type="text"
                  placeholder="example.com or https://www.example.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && !isProcessing && handleSubmit()
                  }
                  className="text-base h-12"
                  disabled={isProcessing}
                />
                <Button
                  onClick={handleSubmit}
                  disabled={!url || isProcessing}
                  size="lg"
                  className="gap-2 px-8"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Processing
                    </>
                  ) : (
                    <>
                      Analyze
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Supports: www.example.com, example.com, http://example.com,
                https://example.com
              </p>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {isProcessing && (
              <Alert>
                <Loader2 className="h-4 w-4 animate-spin" />
                <AlertDescription>
                  <p className="font-medium mb-1">
                    Analyzing website and extracting business data...
                  </p>
                  <p className="text-xs text-muted-foreground">
                    This may take a few moments. You'll be redirected to the
                    dashboard automatically.
                  </p>
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Automated Extraction</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                AI-powered web scraping extracts products, services, and value
                propositions from any business website
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Smart Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Get AI-generated campaign strategies and industry benchmarks
                tailored to your business
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Meta Ads Integration</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Create seed and lookalike audiences for Meta Ads campaigns with
                one click
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
