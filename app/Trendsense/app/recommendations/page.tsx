'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Recommendation {
  recommendation_id: string;
  summary: string;
  priority: 'high' | 'medium' | 'low';
  category?: string;
  action_type?: string;
  confidence_score?: number;
}

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSampleData, setIsSampleData] = useState(false);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
        const response = await fetch(`${API_BASE_URL}/api/v1/actions`);

        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.statusText}`);
        }

        const data = await response.json();
        setIsSampleData(data.is_sample_data === true);
        setRecommendations(data.recommendations || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load recommendations');
      } finally {
        setLoading(false);
      }
    }

    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Smart Recommendations</h1>
        <p className="text-muted-foreground">Loading recommendations...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Smart Recommendations</h1>
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      default: return '🟢';
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-3xl font-bold">Smart Recommendations</h1>
        <Link
          href="/trends/refresh"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm"
        >
          Generate New
        </Link>
      </div>
      <p className="text-muted-foreground mb-6">AI-powered actionable business recommendations</p>

      {/* Sample Data Banner */}
      {isSampleData && (
        <div className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-3 rounded-lg mb-6 flex items-center justify-between">
          <div>
            <span className="font-medium">Demo Data</span>
            <span className="mx-2">|</span>
            <span className="text-sm">Showing sample recommendations. Add signals to get personalized insights.</span>
          </div>
          <Link href="/signals/add" className="text-sm underline hover:no-underline">
            Add Data Source →
          </Link>
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">Total Recommendations</div>
          <div className="text-2xl font-bold">{recommendations.length}</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">High Priority</div>
          <div className="text-2xl font-bold text-red-500">
            {recommendations.filter((r) => r.priority === 'high').length}
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">Medium Priority</div>
          <div className="text-2xl font-bold text-yellow-500">
            {recommendations.filter((r) => r.priority === 'medium').length}
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">Low Priority</div>
          <div className="text-2xl font-bold text-green-500">
            {recommendations.filter((r) => r.priority === 'low').length}
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Active Recommendations</h2>
        {recommendations.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">No recommendations available yet.</p>
            <p className="text-sm text-muted-foreground mb-4">
              Recommendations are generated automatically based on market trends and opportunities detected in your signals.
            </p>
            <Link
              href="/signals/add"
              className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              Add Your First Data Source
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <div key={rec.recommendation_id} className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-lg">{getPriorityIcon(rec.priority)}</span>
                      <span className="text-sm font-medium text-muted-foreground">#{index + 1}</span>
                      <span className={`inline-block text-xs font-medium px-2 py-1 rounded ${
                        rec.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                        rec.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {rec.priority.toUpperCase()} PRIORITY
                      </span>
                      {rec.category && (
                        <span className="text-xs bg-muted px-2 py-1 rounded">
                          {rec.category}
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold mb-2">{rec.summary}</h3>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>ID: {rec.recommendation_id.substring(0, 8)}...</span>
                      {rec.confidence_score && (
                        <span>Confidence: {(rec.confidence_score * 100).toFixed(0)}%</span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      type="button"
                      className="px-4 py-2 border border-border rounded hover:bg-muted transition-colors text-sm"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors text-sm"
                    >
                      Take Action
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
