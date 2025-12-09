'use client';

import { useEffect, useState } from 'react';

interface MarketingInsight {
  channel: string;
  spend: number;
  roi: number;
  contribution: number;
  efficiency: number;
}

export default function AttributionPage() {
  const [insights, setInsights] = useState<MarketingInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchInsights() {
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
        const response = await fetch(`${API_BASE_URL}/api/v1/marketing/insights/test-business`);

        if (!response.ok) {
          // If endpoint doesn't exist (404), just show empty state
          if (response.status === 404) {
            setInsights([]);
            return;
          }
          throw new Error(`Failed to fetch: ${response.statusText}`);
        }

        const data = await response.json();
        // Handle both array response and wrapped object response
        const insightsData = Array.isArray(data) ? data : (data.insights || data.data || []);
        setInsights(Array.isArray(insightsData) ? insightsData : []);
      } catch (err) {
        // Only show error for real errors, not 404s
        if (err instanceof Error && !err.message.includes('Not Found')) {
          setError(err.message);
        } else {
          setInsights([]);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchInsights();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Marketing Attribution</h1>
        <p className="text-muted-foreground">Loading attribution data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Marketing Attribution</h1>
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">Marketing Attribution</h1>
      <p className="text-muted-foreground mb-8">Meridian MMM and ROI tracking</p>

      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Channel Performance</h2>
        {insights.length === 0 ? (
          <p className="text-muted-foreground">No attribution data available. Configure marketing channels and run MMM analysis.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-4 text-sm font-medium text-muted-foreground">Channel</th>
                  <th className="text-right py-2 px-4 text-sm font-medium text-muted-foreground">Spend</th>
                  <th className="text-right py-2 px-4 text-sm font-medium text-muted-foreground">ROI</th>
                  <th className="text-right py-2 px-4 text-sm font-medium text-muted-foreground">Contribution</th>
                  <th className="text-right py-2 px-4 text-sm font-medium text-muted-foreground">Efficiency</th>
                </tr>
              </thead>
              <tbody>
                {insights.map((insight, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-muted/50">
                    <td className="py-3 px-4 text-sm font-medium">{insight.channel}</td>
                    <td className="py-3 px-4 text-sm text-right">${insight.spend.toLocaleString()}</td>
                    <td className="py-3 px-4 text-sm text-right font-medium">{insight.roi.toFixed(2)}x</td>
                    <td className="py-3 px-4 text-sm text-right">{insight.contribution.toFixed(1)}%</td>
                    <td className="py-3 px-4 text-sm text-right text-muted-foreground">{insight.efficiency.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
