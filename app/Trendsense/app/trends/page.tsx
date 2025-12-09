'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Cluster {
  id: string;
  name: string;
  signal_count: number;
  momentum_score: number;
  strength_score: number;
  keywords: string[];
  created_at: string;
}

export default function TrendsPage() {
  const [clusters, setClusters] = useState<Cluster[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSampleData, setIsSampleData] = useState(false);

  useEffect(() => {
    async function fetchClusters() {
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
        const response = await fetch(`${API_BASE_URL}/api/v1/clustering/clusters?limit=20`);

        if (!response.ok) {
          if (response.status === 404) {
            setClusters([]);
            return;
          }
          throw new Error(`Failed to fetch: ${response.statusText}`);
        }

        const data = await response.json();
        setIsSampleData(data.is_sample_data === true);
        const clustersData = Array.isArray(data) ? data : (data.clusters || data.data || []);

        const mappedClusters = clustersData.map((c: Record<string, unknown>) => ({
          id: c.cluster_id || c.id || '',
          name: c.cluster_name || (c.representative_keywords as string[])?.slice(0, 3).join(', ') || 'Unnamed Cluster',
          signal_count: (c.metrics as Record<string, number>)?.signal_count || c.signal_count || 0,
          momentum_score: (c.metrics as Record<string, number>)?.momentum_score || c.momentum_score || 0,
          strength_score: (c.metrics as Record<string, number>)?.strength_score || c.strength_score || 0,
          keywords: (c.representative_keywords as string[]) || [],
          created_at: c.first_seen || c.created_at || new Date().toISOString()
        }));

        setClusters(mappedClusters as Cluster[]);
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Not Found')) {
          setError(err.message);
        } else {
          setClusters([]);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchClusters();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Trend Analysis</h1>
        <p className="text-muted-foreground">Loading trend clusters...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Trend Analysis</h1>
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const getMomentumColor = (score: number) => {
    if (score >= 0.7) return 'text-green-500';
    if (score >= 0.4) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getStrengthBar = (score: number) => {
    return (
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className={`h-2 rounded-full ${score >= 0.7 ? 'bg-green-500' : score >= 0.4 ? 'bg-yellow-500' : 'bg-red-500'}`}
          style={{ width: `${score * 100}%` }}
        />
      </div>
    );
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-3xl font-bold">Trend Analysis</h1>
        <Link
          href="/trends/refresh"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm"
        >
          Refresh Analysis
        </Link>
      </div>
      <p className="text-muted-foreground mb-6">AI-powered clustering and momentum tracking</p>

      {/* Sample Data Banner */}
      {isSampleData && (
        <div className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-3 rounded-lg mb-6 flex items-center justify-between">
          <div>
            <span className="font-medium">Demo Data</span>
            <span className="mx-2">|</span>
            <span className="text-sm">Showing sample trend clusters. Add signals to see real trends.</span>
          </div>
          <Link href="/signals/add" className="text-sm underline hover:no-underline">
            Add Data Source →
          </Link>
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">Active Clusters</div>
          <div className="text-2xl font-bold">{clusters.length}</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">Total Signals</div>
          <div className="text-2xl font-bold">
            {clusters.reduce((sum, c) => sum + c.signal_count, 0)}
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">Avg Strength</div>
          <div className="text-2xl font-bold">
            {clusters.length > 0
              ? `${(clusters.reduce((sum, c) => sum + c.strength_score, 0) / clusters.length * 100).toFixed(0)}%`
              : '0%'}
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">High Momentum</div>
          <div className="text-2xl font-bold text-green-500">
            {clusters.filter((c) => c.momentum_score >= 0.7).length}
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Trend Clusters</h2>
        {clusters.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">No trend clusters available yet.</p>
            <p className="text-sm text-muted-foreground mb-4">
              Clusters are generated automatically when signals are processed and patterns are detected.
            </p>
            <Link
              href="/signals/add"
              className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              Add Your First Data Source
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {clusters.map((cluster) => (
              <div key={cluster.id} className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
                <h3 className="font-semibold mb-2">{cluster.name}</h3>
                {cluster.keywords.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {cluster.keywords.slice(0, 4).map((kw, i) => (
                      <span key={i} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                        {kw}
                      </span>
                    ))}
                    {cluster.keywords.length > 4 && (
                      <span className="text-xs text-muted-foreground">+{cluster.keywords.length - 4} more</span>
                    )}
                  </div>
                )}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Signals:</span>
                    <span className="font-medium">{cluster.signal_count}</span>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-muted-foreground">Strength:</span>
                      <span className="font-medium">{(cluster.strength_score * 100).toFixed(0)}%</span>
                    </div>
                    {getStrengthBar(cluster.strength_score)}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Momentum:</span>
                    <span className={`font-medium ${getMomentumColor(cluster.momentum_score)}`}>
                      {cluster.momentum_score >= 0.7 ? '🔥 ' : cluster.momentum_score >= 0.4 ? '📈 ' : '📉 '}
                      {(cluster.momentum_score * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground pt-2 border-t border-border">
                    Detected: {new Date(cluster.created_at).toLocaleDateString()}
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
