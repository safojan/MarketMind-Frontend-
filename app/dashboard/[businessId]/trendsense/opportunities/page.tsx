'use client';

import { use, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info, Loader2 } from 'lucide-react';
import { trendsenseApi } from "@/lib/trendsense-api";
import { sanitizeBusinessId } from "@/lib/business-to-trendsense";
import { apiClient } from "@/lib/api-client";
import type { Opportunity, OpportunitiesResponse } from "@/lib/trendsense-types";
import type { Business } from "@/lib/types";

export default function OpportunitiesPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  const sanitizedBusinessId = sanitizeBusinessId(businessId);
  
  const [business, setBusiness] = useState<Business | null>(null);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBusinessAndOpportunities();
  }, [businessId]);

  async function loadBusinessAndOpportunities() {
    try {
      // Load business info
      const businessResponse = await apiClient.getBusiness(Number(businessId));
      if (businessResponse.success) {
        setBusiness(businessResponse.business);
      }

      // Load opportunities for this specific business
      const data = await trendsenseApi.opportunities.getHighPriority({ 
        business_id: sanitizedBusinessId, 
        limit: 50 
      });
      
      const response = data as OpportunitiesResponse;
      const opps = response.high_priority_opportunities || response.opportunities || [];
      setOpportunities(opps);
    } catch (err) {
      if (err instanceof Error && !err.message.includes('Not Found')) {
        setError(err.message);
      } else {
        setOpportunities([]);
      }
    } finally {
      setLoading(false);
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'critical': return 'bg-red-500/20 text-red-500';
      case 'high': return 'bg-orange-500/20 text-orange-500';
      case 'medium': return 'bg-yellow-500/20 text-yellow-500';
      default: return 'bg-green-500/20 text-green-500';
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Loading opportunities for your business...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Opportunity Identification</h1>
        <p className="text-muted-foreground">
          Multi-factor scoring and prioritization for {business?.name || 'your business'}
        </p>
      </div>

      {/* Business Context Alert */}
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Showing opportunities for <span className="font-semibold">{business?.name || `Business ${businessId}`}</span> only.
          Opportunities are identified from your business trends and market analysis.
        </AlertDescription>
      </Alert>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>High-Priority Opportunities ({opportunities.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {opportunities.length === 0 ? (
            <div className="text-center py-12">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💎</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">No Opportunities Yet</h3>
              <p className="text-muted-foreground mb-6">
                Opportunities for <span className="font-medium">{business?.name || 'your business'}</span> will appear here once market analysis is complete.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {opportunities.map((opp) => {
                const score = opp.composite_score || opp.score;
                const createdDate = opp.identified_at || opp.created_at;
                
                return (
                  <div key={opp.opportunity_id} className="border rounded-lg p-4 hover:border-primary transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold mb-1">{opp.title}</h3>
                        <Badge className={getPriorityColor(opp.priority)}>
                          {opp.priority}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">{(score * 100).toFixed(0)}%</div>
                        <div className="text-xs text-muted-foreground">Score</div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{opp.description}</p>
                    <div className="flex gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Type: </span>
                        <span className="font-medium">{opp.opportunity_type}</span>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground mt-2">
                      Identified: {new Date(createdDate).toLocaleDateString()}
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
