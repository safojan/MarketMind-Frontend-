'use client';

import { useEffect, useState } from 'react';

interface HealthStatus {
  status: string;
  version: string;
  timestamp: string;
  uptime?: number;
  database?: string;
}

export default function MonitoringPage() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchHealth() {
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
        const response = await fetch(`${API_BASE_URL}/health`);

        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.statusText}`);
        }

        const data = await response.json();
        setHealth(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setLoading(false);
      }
    }

    fetchHealth();

    // Refresh health status every 30 seconds
    const interval = setInterval(fetchHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">System Monitoring</h1>
        <p className="text-muted-foreground">Loading system health...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">System Monitoring</h1>
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'healthy':
      case 'ok':
        return 'text-success bg-success/10 border-success/20';
      case 'degraded':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'unhealthy':
        return 'text-danger bg-danger/10 border-danger/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">System Monitoring</h1>
      <p className="text-muted-foreground mb-8">Health dashboard and performance metrics</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className={`border rounded-lg p-6 ${getStatusColor(health?.status || 'unknown')}`}>
          <h3 className="text-sm font-medium mb-2">System Status</h3>
          <p className="text-3xl font-bold capitalize">{health?.status || 'Unknown'}</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">API Version</h3>
          <p className="text-3xl font-bold">{health?.version || 'N/A'}</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Uptime</h3>
          <p className="text-3xl font-bold">
            {health?.uptime ? `${Math.floor(health.uptime / 3600)}h` : 'N/A'}
          </p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">System Details</h2>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Last Check</span>
            <span className="font-medium">
              {health?.timestamp ? new Date(health.timestamp).toLocaleString() : 'N/A'}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Database</span>
            <span className="font-medium">{health?.database || 'Connected'}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-muted-foreground">Auto-refresh</span>
            <span className="font-medium">Every 30 seconds</span>
          </div>
        </div>
      </div>
    </div>
  );
}
