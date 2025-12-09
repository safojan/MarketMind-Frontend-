'use client';

import { useEffect, useState } from 'react';

interface Opportunity {
  id: string;
  title: string;
  description: string;
  score: number;
  priority: string;
  opportunity_type: string;
  created_at: string;
}

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOpportunities() {
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
        // Use high-priority endpoint that doesn't require business_id
        const response = await fetch(`${API_BASE_URL}/api/v1/opportunities/high-priority?limit=20`);

        if (!response.ok) {
          if (response.status === 404) {
            setOpportunities([]);
            return;
          }
          throw new Error(`Failed to fetch: ${response.statusText}`);
        }

        const data = await response.json();
        // Handle the response format
        const oppsData = data.high_priority_opportunities || data.opportunities || (Array.isArray(data) ? data : []);

        const mappedOpps = oppsData.map((o: any) => ({
          id: o.opportunity_id || o.id,
          title: o.title || 'Untitled Opportunity',
          description: o.description || '',
          score: o.composite_score || o.score || 0,
          priority: o.priority || 'medium',
          opportunity_type: o.opportunity_type || 'general',
          created_at: o.identified_at || o.created_at || new Date().toISOString()
        }));

        setOpportunities(mappedOpps);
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

    fetchOpportunities();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Opportunity Identification</h1>
        <p className="text-muted-foreground">Loading opportunities...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Opportunity Identification</h1>
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'critical': return 'bg-red-500/20 text-red-500';
      case 'high': return 'bg-orange-500/20 text-orange-500';
      case 'medium': return 'bg-yellow-500/20 text-yellow-500';
      default: return 'bg-green-500/20 text-green-500';
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">Opportunity Identification</h1>
      <p className="text-muted-foreground mb-8">Multi-factor scoring and prioritization</p>

      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">High-Priority Opportunities ({opportunities.length})</h2>
        {opportunities.length === 0 ? (
          <p className="text-muted-foreground">No high-priority opportunities identified. Analyze market data to discover new opportunities.</p>
        ) : (
          <div className="space-y-4">
            {opportunities.map((opp) => (
              <div key={opp.id} className="border border-border rounded-lg p-4 hover:border-primary transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold">{opp.title}</h3>
                    <span className={"text-xs px-2 py-0.5 rounded " + getPriorityColor(opp.priority)}>
                      {opp.priority}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">{(opp.score * 100).toFixed(0)}%</div>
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
                  Identified: {new Date(opp.created_at).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}