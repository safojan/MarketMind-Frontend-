"use client";

import { use, useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Label } from "@/components/ui/label";
import { Loader2, Users, Target, Plus, AlertCircle, RefreshCw, CheckCircle2 } from "lucide-react";
import { apiClient } from "@/lib/api-client";

interface CustomerData {
  email: string;
  phone: string;
  first_name: string;
  last_name: string;
  city: string;
  country: string;
}

interface Audience {
  audience_id: string | number;
  name: string;
  type: string;
  platform: string;
  size: number;
  status: string;
  meta_audience_id?: string;
  business_id?: number;
  created_at?: string;
}

export default function AudiencesPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  const [audiences, setAudiences] = useState<Audience[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [customerDataInput, setCustomerDataInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadAudiences();
  }, [businessId]);

  const loadAudiences = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('[Audiences] Fetching audiences for business:', businessId);
      const response = await apiClient.getAudiencesByBusiness(Number(businessId));
      console.log('[Audiences] Response:', response);
      
      if (response.success && response.audiences) {
        setAudiences(response.audiences);
      } else {
        setAudiences([]);
      }
    } catch (error) {
      console.error("[Audiences] Failed to load audiences:", error);
      setError(error instanceof Error ? error.message : "Failed to load audiences");
      setAudiences([]);
    } finally {
      setLoading(false);
    }
  };

  const createSeedAudience = async (customerData: CustomerData[]) => {
    setCreating(true);
    setError(null);
    try {
      console.log('[Audiences] Creating seed audience with data:', customerData);
      const response = await apiClient.createSeedAudience(Number(businessId), customerData);
      console.log('[Audiences] Create response:', response);
      
      if (response.success && response.audience) {
        // Add the new audience to the list
        setAudiences([...audiences, response.audience]);
        setShowForm(false);
        setCustomerDataInput("");
        
        // Reload audiences to get fresh data
        setTimeout(() => loadAudiences(), 1000);
      } else {
        setError("Failed to create audience");
      }
    } catch (error) {
      console.error("[Audiences] Failed to create audience:", error);
      setError(error instanceof Error ? error.message : "Failed to create audience");
    } finally {
      setCreating(false);
    }
  };

  const useSampleData = () => {
    const sampleData: CustomerData[] = [
      {
        email: "customer1@example.com",
        phone: "+1234567890",
        first_name: "John",
        last_name: "Doe",
        city: "New York",
        country: "USA"
      },
      {
        email: "customer2@example.com",
        phone: "+1234567891",
        first_name: "Jane",
        last_name: "Smith",
        city: "Los Angeles",
        country: "USA"
      },
      {
        email: "customer3@example.com",
        phone: "+1234567892",
        first_name: "Bob",
        last_name: "Johnson",
        city: "Chicago",
        country: "USA"
      }
    ];
    createSeedAudience(sampleData);
  };

  const parseCustomerDataJSON = () => {
    try {
      const parsed = JSON.parse(customerDataInput);
      if (Array.isArray(parsed)) {
        createSeedAudience(parsed);
      } else if (parsed.customer_data && Array.isArray(parsed.customer_data)) {
        createSeedAudience(parsed.customer_data);
      } else {
        setError("Invalid format. Please provide an array of customer objects.");
      }
    } catch (error) {
      setError("Invalid JSON format. Please check your input.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Loading audiences...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Audiences</h1>
          <p className="text-muted-foreground">
            Create and manage Meta Ads audience segments
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={loadAudiences} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Seed Audience
          </Button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Create Audience Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create Seed Audience</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                All customer data is hashed (SHA-256) before being sent to Meta Ads for privacy.
              </AlertDescription>
            </Alert>

            <div>
              <Label htmlFor="customerData">Customer Data (JSON Format)</Label>
              <textarea
                id="customerData"
                className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[200px] font-mono"
                placeholder={`[\n  {\n    "email": "customer@example.com",\n    "phone": "+1234567890",\n    "first_name": "John",\n    "last_name": "Doe",\n    "city": "New York",\n    "country": "USA"\n  }\n]`}
                value={customerDataInput}
                onChange={(e) => setCustomerDataInput(e.target.value)}
                disabled={creating}
              />
            </div>

            <div className="flex gap-2">
              <Button
                onClick={parseCustomerDataJSON}
                disabled={!customerDataInput || creating}
                className="flex-1"
              >
                {creating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  "Create Seed Audience"
                )}
              </Button>
              <Button
                onClick={useSampleData}
                variant="outline"
                disabled={creating}
                className="flex-1"
              >
                Use Sample Data
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Audiences List */}
      {audiences.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No audiences yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Create your first seed audience to get started
            </p>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Seed Audience
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Your Audiences ({audiences.length})</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {audiences.map((audience) => (
              <Card key={audience.audience_id} className="hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {audience.type === "seed" ? (
                        <Target className="h-5 w-5 text-primary" />
                      ) : (
                        <Users className="h-5 w-5 text-primary" />
                      )}
                      <CardTitle className="text-base line-clamp-2">{audience.name}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="capitalize">
                      {audience.type}
                    </Badge>
                    <Badge 
                      variant={audience.status === 'active' ? 'default' : 'secondary'}
                      className="capitalize"
                    >
                      {audience.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Size:</span>
                      <span className="font-medium">
                        {audience.size ? audience.size.toLocaleString() : 'Calculating...'} users
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Platform:</span>
                      <span className="font-medium capitalize">{audience.platform}</span>
                    </div>
                    {audience.meta_audience_id && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Meta ID:</span>
                        <span className="font-mono text-xs">{audience.meta_audience_id}</span>
                      </div>
                    )}
                    {audience.created_at && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Created:</span>
                        <span className="text-xs">
                          {new Date(audience.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>

                  {audience.status === 'active' && (
                    <div className="flex items-center gap-2 text-xs text-green-600 pt-2 border-t">
                      <CheckCircle2 className="h-3 w-3" />
                      <span>Ready to use in campaigns</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
