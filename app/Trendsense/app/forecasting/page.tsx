'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Forecast {
  id: string;
  cluster_id: string;
  topic_name: string;
  prediction_date: string;
  predicted_value: number;
  confidence_interval_lower: number;
  confidence_interval_upper: number;
  confidence_score: number;
  trend_direction: string;
  created_at: string;
}

export default function ForecastingPage() {
  const [forecasts, setForecasts] = useState<Forecast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSampleData, setIsSampleData] = useState(false);

  useEffect(() => {
    async function fetchForecasts() {
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
        const response = await fetch(`${API_BASE_URL}/api/v1/forecasting/forecasts?limit=20`);

        if (!response.ok) {
          if (response.status === 404) {
            setForecasts([]);
            return;
          }
          throw new Error(`Failed to fetch: ${response.statusText}`);
        }

        const data = await response.json();
        setIsSampleData(data.is_sample_data === true);
        const forecastsData = Array.isArray(data) ? data : (data.forecasts || data.data || []);

        const mappedForecasts = forecastsData.map((f: Record<string, unknown>) => ({
          id: f.forecast_id || f.id || '',
          cluster_id: f.cluster_id || '',
          topic_name: f.topic_name || 'Market Trend',
          prediction_date: f.forecast_date || f.prediction_date || new Date().toISOString(),
          predicted_value: f.predicted_value || f.forecast_value || 0,
          confidence_interval_lower: (f.confidence_interval as Record<string, number>)?.lower || f.confidence_interval_lower || 0,
          confidence_interval_upper: (f.confidence_interval as Record<string, number>)?.upper || f.confidence_interval_upper || 0,
          confidence_score: f.confidence_score || 0.5,
          trend_direction: f.trend_direction || 'stable',
          created_at: f.created_at || new Date().toISOString()
        }));

        setForecasts(mappedForecasts as Forecast[]);
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Not Found')) {
          setError(err.message);
        } else {
          setForecasts([]);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchForecasts();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Predictive Forecasting</h1>
        <p className="text-muted-foreground">Loading forecasts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Predictive Forecasting</h1>
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const getTrendIcon = (direction: string) => {
    switch (direction) {
      case 'increasing': return '📈';
      case 'decreasing': return '📉';
      default: return '➡️';
    }
  };

  const getTrendColor = (direction: string) => {
    switch (direction) {
      case 'increasing': return 'text-green-500';
      case 'decreasing': return 'text-red-500';
      default: return 'text-yellow-500';
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-3xl font-bold">Predictive Forecasting</h1>
        <Link
          href="/trends/refresh"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm"
        >
          Refresh Forecasts
        </Link>
      </div>
      <p className="text-muted-foreground mb-6">AI-powered market trend predictions</p>

      {/* Sample Data Banner */}
      {isSampleData && (
        <div className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-3 rounded-lg mb-6 flex items-center justify-between">
          <div>
            <span className="font-medium">Demo Data</span>
            <span className="mx-2">|</span>
            <span className="text-sm">Showing sample forecasts. Add signals to generate real predictions.</span>
          </div>
          <Link href="/signals/add" className="text-sm underline hover:no-underline">
            Add Data Source →
          </Link>
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">Total Forecasts</div>
          <div className="text-2xl font-bold">{forecasts.length}</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground">Avg Confidence</div>
          <div className="text-2xl font-bold">
            {forecasts.length > 0
              ? `${(forecasts.reduce((sum, f) => sum + f.confidence_score, 0) / forecasts.length * 100).toFixed(0)}%`
              : '0%'}
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground text-green-500">Increasing</div>
          <div className="text-2xl font-bold text-green-500">
            {forecasts.filter((f) => f.trend_direction === 'increasing').length}
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-sm text-muted-foreground text-red-500">Decreasing</div>
          <div className="text-2xl font-bold text-red-500">
            {forecasts.filter((f) => f.trend_direction === 'decreasing').length}
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Market Forecasts</h2>
        {forecasts.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">No forecasts available yet.</p>
            <p className="text-sm text-muted-foreground mb-4">
              Forecasts are generated automatically when you have enough signal data.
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
            {forecasts.map((forecast) => (
              <div key={forecast.id} className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{getTrendIcon(forecast.trend_direction)}</span>
                      <span className="font-semibold">{forecast.topic_name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded ${getTrendColor(forecast.trend_direction)} bg-current/10`}>
                        {forecast.trend_direction}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Forecast for {new Date(forecast.prediction_date).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{(forecast.predicted_value as number).toFixed(1)}%</div>
                    <div className="text-xs text-muted-foreground">
                      Range: {(forecast.confidence_interval_lower as number).toFixed(1)}% - {(forecast.confidence_interval_upper as number).toFixed(1)}%
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Confidence: {((forecast.confidence_score as number) * 100).toFixed(0)}%
                    </div>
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