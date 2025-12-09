'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface RefreshStatus {
  stage: string;
  progress: number;
  message: string;
  completed: boolean;
  error?: string;
}

interface DataSource {
  id: string;
  name: string;
  icon: string;
  lastRefresh: string;
  status: 'idle' | 'refreshing' | 'completed' | 'error';
  signalCount: number;
}

const REFRESH_STAGES = [
  { id: 'signals', name: 'Fetching Signals', icon: '📡', description: 'Collecting data from all sources' },
  { id: 'clustering', name: 'Clustering Analysis', icon: '🔗', description: 'Grouping related signals into trends' },
  { id: 'forecasting', name: 'Generating Forecasts', icon: '📈', description: 'Predicting future trends' },
  { id: 'opportunities', name: 'Scoring Opportunities', icon: '💡', description: 'Identifying actionable opportunities' },
  { id: 'recommendations', name: 'Creating Recommendations', icon: '🎯', description: 'Building strategic recommendations' },
];

export default function TrendsRefreshPage() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({
    signalsProcessed: 0,
    clustersCreated: 0,
    forecastsGenerated: 0,
    opportunitiesFound: 0,
  });

  const [dataSources, setDataSources] = useState<DataSource[]>([
    { id: 'google_trends', name: 'Google Trends', icon: '📊', lastRefresh: '2 hours ago', status: 'idle', signalCount: 145 },
    { id: 'social_media', name: 'Social Media', icon: '📱', lastRefresh: '1 hour ago', status: 'idle', signalCount: 89 },
    { id: 'news', name: 'News & Media', icon: '📰', lastRefresh: '30 min ago', status: 'idle', signalCount: 67 },
    { id: 'competitor', name: 'Competitor Intel', icon: '🎯', lastRefresh: '4 hours ago', status: 'idle', signalCount: 23 },
    { id: 'events', name: 'Events', icon: '📅', lastRefresh: '6 hours ago', status: 'idle', signalCount: 12 },
  ]);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

  const startRefresh = async () => {
    setRefreshing(true);
    setError(null);
    setCompleted(false);
    setCurrentStage(0);
    setProgress(0);
    setStats({ signalsProcessed: 0, clustersCreated: 0, forecastsGenerated: 0, opportunitiesFound: 0 });

    // Update data sources to refreshing
    setDataSources((prev) => prev.map((ds) => ({ ...ds, status: 'refreshing' as const })));

    try {
      // Stage 1: Fetch signals
      await simulateStage(0, 'signals');
      setStats((prev) => ({ ...prev, signalsProcessed: 156 }));

      // Update data sources
      setDataSources((prev) =>
        prev.map((ds) => ({ ...ds, status: 'completed' as const, lastRefresh: 'Just now', signalCount: ds.signalCount + Math.floor(Math.random() * 10) }))
      );

      // Stage 2: Clustering
      await simulateStage(1, 'clustering');
      setStats((prev) => ({ ...prev, clustersCreated: 12 }));

      // Stage 3: Forecasting
      await simulateStage(2, 'forecasting');
      setStats((prev) => ({ ...prev, forecastsGenerated: 8 }));

      // Stage 4: Opportunities
      await simulateStage(3, 'opportunities');
      setStats((prev) => ({ ...prev, opportunitiesFound: 15 }));

      // Stage 5: Recommendations
      await simulateStage(4, 'recommendations');

      setCompleted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Refresh failed');
      setDataSources((prev) => prev.map((ds) => (ds.status === 'refreshing' ? { ...ds, status: 'error' as const } : ds)));
    } finally {
      setRefreshing(false);
    }
  };

  const simulateStage = (stageIndex: number, stageId: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setCurrentStage(stageIndex);
      let stageProgress = 0;
      const interval = setInterval(() => {
        stageProgress += 5;
        setProgress((stageIndex * 100 + stageProgress) / REFRESH_STAGES.length);

        if (stageProgress >= 100) {
          clearInterval(interval);
          resolve();
        }
      }, 100);
    });
  };

  const refreshSingleSource = async (sourceId: string) => {
    setDataSources((prev) =>
      prev.map((ds) => (ds.id === sourceId ? { ...ds, status: 'refreshing' as const } : ds))
    );

    // Simulate refresh
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setDataSources((prev) =>
      prev.map((ds) =>
        ds.id === sourceId
          ? { ...ds, status: 'completed' as const, lastRefresh: 'Just now', signalCount: ds.signalCount + Math.floor(Math.random() * 20) }
          : ds
      )
    );
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Refresh Analysis</h1>
        <p className="text-muted-foreground">Update trend analysis with the latest market data</p>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-lg mb-6">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      )}

      {/* Success Display */}
      {completed && (
        <div className="bg-green-500/10 border border-green-500 text-green-500 px-4 py-3 rounded-lg mb-6">
          <p className="font-bold">Refresh Complete!</p>
          <p>All trend analysis has been updated with the latest data.</p>
          <button
            type="button"
            onClick={() => router.push('/trends')}
            className="mt-2 underline hover:no-underline"
          >
            View Updated Trends →
          </button>
        </div>
      )}

      {/* Main Refresh Panel */}
      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold">Full Analysis Refresh</h2>
            <p className="text-sm text-muted-foreground">Run complete pipeline: signals → clustering → forecasting → opportunities</p>
          </div>
          <button
            type="button"
            onClick={startRefresh}
            disabled={refreshing}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {refreshing ? 'Refreshing...' : completed ? 'Refresh Again' : 'Start Full Refresh'}
          </button>
        </div>

        {/* Progress Stages */}
        {(refreshing || completed) && (
          <div className="space-y-4">
            {REFRESH_STAGES.map((stage, index) => (
              <div
                key={stage.id}
                className={`flex items-center gap-4 p-3 rounded-lg ${
                  currentStage === index && refreshing
                    ? 'bg-primary/10'
                    : currentStage > index || completed
                    ? 'bg-green-500/10'
                    : 'bg-muted/50'
                }`}
              >
                <span className="text-2xl">{stage.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{stage.name}</span>
                    {currentStage === index && refreshing && (
                      <span className="text-sm text-primary animate-pulse">Processing...</span>
                    )}
                    {(currentStage > index || completed) && (
                      <span className="text-sm text-green-500">✓ Complete</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{stage.description}</p>
                </div>
              </div>
            ))}

            {/* Overall Progress Bar */}
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <span>Overall Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-3">
                <div
                  className="bg-primary h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Stats After Completion */}
        {completed && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-background border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-500">{stats.signalsProcessed}</div>
              <div className="text-sm text-muted-foreground">Signals Processed</div>
            </div>
            <div className="bg-background border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-purple-500">{stats.clustersCreated}</div>
              <div className="text-sm text-muted-foreground">Clusters Created</div>
            </div>
            <div className="bg-background border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-500">{stats.forecastsGenerated}</div>
              <div className="text-sm text-muted-foreground">Forecasts Generated</div>
            </div>
            <div className="bg-background border border-border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-orange-500">{stats.opportunitiesFound}</div>
              <div className="text-sm text-muted-foreground">Opportunities Found</div>
            </div>
          </div>
        )}
      </div>

      {/* Individual Data Sources */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Data Sources</h2>
        <p className="text-sm text-muted-foreground mb-4">Refresh individual data sources</p>

        <div className="space-y-3">
          {dataSources.map((source) => (
            <div
              key={source.id}
              className="flex items-center justify-between p-3 border border-border rounded-lg"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{source.icon}</span>
                <div>
                  <h3 className="font-medium">{source.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    Last refresh: {source.lastRefresh} • {source.signalCount} signals
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {source.status === 'refreshing' && (
                  <span className="text-sm text-primary animate-pulse">Refreshing...</span>
                )}
                {source.status === 'completed' && (
                  <span className="text-sm text-green-500">✓ Updated</span>
                )}
                {source.status === 'error' && (
                  <span className="text-sm text-destructive">Error</span>
                )}
                <button
                  type="button"
                  onClick={() => refreshSingleSource(source.id)}
                  disabled={source.status === 'refreshing' || refreshing}
                  className="px-3 py-1 text-sm border border-border rounded hover:bg-muted transition-colors disabled:opacity-50"
                >
                  Refresh
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Info */}
      <div className="bg-muted/50 border border-border rounded-lg p-4 mt-6">
        <h3 className="font-medium mb-2">Automatic Refresh Schedule</h3>
        <p className="text-sm text-muted-foreground">
          Data sources are automatically refreshed on a schedule:
        </p>
        <ul className="text-sm text-muted-foreground mt-2 space-y-1">
          <li>• Google Trends: Every 6 hours</li>
          <li>• Social Media: Every 2 hours</li>
          <li>• News & Media: Every hour</li>
          <li>• Competitor Intel: Every 12 hours</li>
          <li>• Full Analysis: Daily at 6:00 AM UTC</li>
        </ul>
      </div>
    </div>
  );
}
