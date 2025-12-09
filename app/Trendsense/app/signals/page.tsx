'use client';

import { useEffect, useState } from 'react';

interface SignalStats {
  total_count: number;
  source_breakdown: Record<string, number>;
  average_signal_strength: number;
  query_start_time: string | null;
  query_end_time: string | null;
}

interface Signal {
  signal_id: string;
  source: string;
  signal_type: string;
  topic_keywords: string[];
  signal_strength: number;
  timestamp: string;
  confidence_score: number;
}

interface FeasibilityResult {
  is_valid: boolean;
  validation_errors: { field: string; message: string }[];
  validation_warnings: { field: string; message: string }[];
  analysis: {
    signal_strength: number;
    impact_score: number;
    feasibility: string;
    feasibility_color: string;
    recency: string;
    recency_factor: number;
  };
  breakdown: {
    base_strength: number;
    confidence_applied: number;
    source_weight: number;
    type_multiplier: number;
  };
  recommendations: string[];
  ready_to_ingest: boolean;
}

interface InsightsResult {
  signal_summary: {
    source: string;
    type: string;
    volume: number;
    confidence: number;
    keywords: string[];
    geographic_scope: string;
  };
  opportunity_assessment: {
    score: number;
    rating: string;
    market_potential: string;
  };
  risk_analysis: {
    risk_level: string;
    risk_score: number;
    risk_factors: string[];
  };
  market_insights: Array<{
    category: string;
    insight: string;
    confidence: number;
    [key: string]: unknown;
  }>;
  recommended_actions: Array<{
    priority: string;
    action: string;
    description: string;
    timeline: string;
    resources: string;
  }>;
  timing_recommendations: {
    optimal_action_window: string;
    market_timing: string;
    urgency_level: string;
    seasonality_note: string;
  };
  resource_allocation: {
    recommended_budget_allocation: string;
    team_focus: string[];
    channel_priority: string[];
    estimated_roi_potential: string;
  };
  next_steps: string[];
  is_valid: boolean;
  generated_at: string;
}

const SIGNAL_SOURCES = [
  'google_trends',
  'social_media',
  'news',
  'events',
  'competitor',
  'internal',
  'external_data',
  'user_input',
  'weather',
  'infrastructure',
];

const SIGNAL_TYPES = [
  'search_volume',
  'social_mention',
  'news_mention',
  'event_occurrence',
  'competitor_activity',
  'business_metric',
  'user_behavior',
  'weather_event',
  'search_trend',
  'forecast',
  'alert',
];

type TabType = 'overview' | 'tester' | 'insights';

export default function SignalsPage() {
  const [stats, setStats] = useState<SignalStats | null>(null);
  const [signals, setSignals] = useState<Signal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Signal input form state
  const [analyzing, setAnalyzing] = useState(false);
  const [ingesting, setIngesting] = useState(false);
  const [generatingInsights, setGeneratingInsights] = useState(false);
  const [feasibilityResult, setFeasibilityResult] = useState<FeasibilityResult | null>(null);
  const [insightsResult, setInsightsResult] = useState<InsightsResult | null>(null);
  const [ingestSuccess, setIngestSuccess] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    business_id: 'test-business',
    source: 'google_trends',
    signal_type: 'search_volume',
    topic_keywords: '',
    raw_volume: '10000',
    confidence_score: '0.85',
    geographic_scope: 'global',
  });

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const statsResponse = await fetch(`${API_BASE_URL}/api/v1/signals/statistics`);
      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData.statistics || null);
      }

      const signalsResponse = await fetch(`${API_BASE_URL}/api/v1/signals?limit=10`);
      if (signalsResponse.ok) {
        const signalsData = await signalsResponse.json();
        const signalsArray = signalsData.signals || (Array.isArray(signalsData) ? signalsData : []);
        setSignals(signalsArray);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear previous results when form changes
    setFeasibilityResult(null);
    setInsightsResult(null);
    setIngestSuccess(null);
  };

  const buildPayload = () => {
    const keywords = formData.topic_keywords
      .split(',')
      .map((k) => k.trim())
      .filter((k) => k.length > 0);

    return {
      business_id: formData.business_id,
      source: formData.source,
      signal_type: formData.signal_type,
      topic_keywords: keywords.length > 0 ? keywords : ['market trend'],
      raw_volume: parseFloat(formData.raw_volume) || 0,
      confidence_score: parseFloat(formData.confidence_score) || 0.5,
      geographic_scope: formData.geographic_scope,
      timestamp: new Date().toISOString(),
    };
  };

  const analyzeSignal = async () => {
    setAnalyzing(true);
    setFeasibilityResult(null);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/signals/analyze-feasibility`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload()),
      });

      if (response.ok) {
        const result = await response.json();
        setFeasibilityResult(result);
      } else {
        const errorData = await response.json();
        setError(errorData.detail || 'Failed to analyze signal');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze signal');
    } finally {
      setAnalyzing(false);
    }
  };

  const generateInsights = async () => {
    setGeneratingInsights(true);
    setInsightsResult(null);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/signals/generate-insights`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload()),
      });

      if (response.ok) {
        const result = await response.json();
        setInsightsResult(result);
      } else {
        const errorData = await response.json();
        setError(errorData.detail || 'Failed to generate insights');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate insights');
    } finally {
      setGeneratingInsights(false);
    }
  };

  const ingestSignal = async () => {
    setIngesting(true);
    setIngestSuccess(null);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/signals/ingest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload()),
      });

      if (response.ok) {
        const result = await response.json();
        setIngestSuccess(`Signal ingested successfully! Batch ID: ${result.batch_id}`);
        // Refresh signals list
        fetchData();
      } else {
        const errorData = await response.json();
        setError(errorData.detail || 'Failed to ingest signal');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to ingest signal');
    } finally {
      setIngesting(false);
    }
  };

  const getFeasibilityColor = (color: string) => {
    switch (color) {
      case 'green': return 'bg-green-500/20 text-green-500 border-green-500';
      case 'blue': return 'bg-blue-500/20 text-blue-500 border-blue-500';
      case 'yellow': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500';
      case 'red': return 'bg-red-500/20 text-red-500 border-red-500';
      default: return 'bg-gray-500/20 text-gray-500 border-gray-500';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high': return 'bg-red-500/20 text-red-400';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400';
      case 'low': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getRiskColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-yellow-500';
      case 'low': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Signals Harvesting</h1>
        <p className="text-muted-foreground">Loading signal statistics...</p>
      </div>
    );
  }

  const renderSignalForm = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      <div>
        <label htmlFor="business_id" className="block text-sm font-medium mb-1">Business ID</label>
        <input
          type="text"
          id="business_id"
          name="business_id"
          value={formData.business_id}
          onChange={handleInputChange}
          placeholder="Enter business ID"
          className="w-full bg-background border border-border rounded px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="source" className="block text-sm font-medium mb-1">Source</label>
        <select
          id="source"
          name="source"
          title="Select signal source"
          value={formData.source}
          onChange={handleInputChange}
          className="w-full bg-background border border-border rounded px-3 py-2 text-sm"
        >
          {SIGNAL_SOURCES.map((s) => (
            <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="signal_type" className="block text-sm font-medium mb-1">Signal Type</label>
        <select
          id="signal_type"
          name="signal_type"
          title="Select signal type"
          value={formData.signal_type}
          onChange={handleInputChange}
          className="w-full bg-background border border-border rounded px-3 py-2 text-sm"
        >
          {SIGNAL_TYPES.map((t) => (
            <option key={t} value={t}>{t.replace(/_/g, ' ')}</option>
          ))}
        </select>
      </div>

      <div className="md:col-span-2 lg:col-span-3">
        <label htmlFor="topic_keywords" className="block text-sm font-medium mb-1">Topic Keywords (comma-separated)</label>
        <textarea
          id="topic_keywords"
          name="topic_keywords"
          value={formData.topic_keywords}
          onChange={handleInputChange}
          placeholder="e.g., AI, machine learning, automation, deep learning"
          className="w-full bg-background border border-border rounded px-3 py-2 text-sm h-20"
        />
      </div>

      <div>
        <label htmlFor="raw_volume" className="block text-sm font-medium mb-1">Raw Volume</label>
        <input
          type="number"
          id="raw_volume"
          name="raw_volume"
          value={formData.raw_volume}
          onChange={handleInputChange}
          placeholder="Enter raw volume"
          className="w-full bg-background border border-border rounded px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="confidence_score" className="block text-sm font-medium mb-1">Confidence Score (0-1)</label>
        <input
          type="number"
          id="confidence_score"
          name="confidence_score"
          value={formData.confidence_score}
          onChange={handleInputChange}
          step="0.05"
          min="0"
          max="1"
          placeholder="0.0 - 1.0"
          className="w-full bg-background border border-border rounded px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label htmlFor="geographic_scope" className="block text-sm font-medium mb-1">Geographic Scope</label>
        <select
          id="geographic_scope"
          name="geographic_scope"
          title="Select geographic scope"
          value={formData.geographic_scope}
          onChange={handleInputChange}
          className="w-full bg-background border border-border rounded px-3 py-2 text-sm"
        >
          <option value="global">Global</option>
          <option value="country">Country</option>
          <option value="region">Region</option>
          <option value="city">City</option>
          <option value="local">Local</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">Signals Harvesting</h1>
      <p className="text-muted-foreground mb-8">Multi-source data collection, analysis, and actionable insights</p>

      {/* Tab Navigation */}
      <div className="flex border-b border-border mb-6">
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'overview'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          Overview
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('tester')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'tester'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          Signal Tester
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('insights')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'insights'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          Generate Insights
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded mb-6">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      )}

      {/* Success Display */}
      {ingestSuccess && (
        <div className="bg-green-500/10 border border-green-500 text-green-500 px-4 py-3 rounded mb-6">
          <p>{ingestSuccess}</p>
        </div>
      )}

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Signals</h3>
              <p className="text-3xl font-bold">{stats?.total_count || 0}</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Active Sources</h3>
              <p className="text-3xl font-bold">{stats?.source_breakdown ? Object.keys(stats.source_breakdown).length : 0}</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Avg Strength</h3>
              <p className="text-3xl font-bold">{stats?.average_signal_strength ? stats.average_signal_strength.toFixed(2) : '0.00'}</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Displayed</h3>
              <p className="text-3xl font-bold">{signals.length}</p>
            </div>
          </div>

          {/* Latest Signals */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Latest Signals</h2>
            {signals.length === 0 ? (
              <p className="text-muted-foreground">No signals available. Use the Signal Tester tab to create new signals.</p>
            ) : (
              <div className="space-y-4">
                {signals.map((signal) => (
                  <div key={signal.signal_id} className="border border-border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <span className="inline-block bg-primary/10 text-primary text-xs font-medium px-2 py-1 rounded mr-2">
                          {signal.source}
                        </span>
                        <span className="inline-block bg-secondary/10 text-secondary-foreground text-xs font-medium px-2 py-1 rounded">
                          {signal.signal_type}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(signal.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm mb-2">Keywords: {signal.topic_keywords?.join(', ') || 'None'}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Strength: {signal.signal_strength?.toFixed(2) || '0.00'}</span>
                      <span>Confidence: {((signal.confidence_score || 0) * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Signal Tester Tab */}
      {activeTab === 'tester' && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Signal Feasibility Tester</h2>
          <p className="text-muted-foreground mb-6">
            Test a signal&apos;s feasibility before ingesting. Analyze strength, impact, and get recommendations.
          </p>

          {renderSignalForm()}

          <div className="flex gap-4">
            <button
              type="button"
              onClick={analyzeSignal}
              disabled={analyzing}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {analyzing ? 'Analyzing...' : 'Analyze Feasibility'}
            </button>

            {feasibilityResult?.ready_to_ingest && (
              <button
                type="button"
                onClick={ingestSignal}
                disabled={ingesting}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                {ingesting ? 'Ingesting...' : 'Ingest Signal'}
              </button>
            )}
          </div>

          {/* Feasibility Results */}
          {feasibilityResult && (
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className={`px-4 py-2 rounded-lg border ${getFeasibilityColor(feasibilityResult.analysis.feasibility_color)}`}>
                  <span className="font-bold">{feasibilityResult.analysis.feasibility}</span> Feasibility
                </div>
                <div className={`px-3 py-1 rounded ${feasibilityResult.ready_to_ingest ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                  {feasibilityResult.ready_to_ingest ? 'Ready to Ingest' : 'Not Ready'}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-background border border-border rounded-lg p-4">
                  <div className="text-sm text-muted-foreground">Signal Strength</div>
                  <div className="text-2xl font-bold">{(feasibilityResult.analysis.signal_strength * 100).toFixed(1)}%</div>
                </div>
                <div className="bg-background border border-border rounded-lg p-4">
                  <div className="text-sm text-muted-foreground">Impact Score</div>
                  <div className="text-2xl font-bold">{(feasibilityResult.analysis.impact_score * 100).toFixed(1)}%</div>
                </div>
                <div className="bg-background border border-border rounded-lg p-4">
                  <div className="text-sm text-muted-foreground">Recency</div>
                  <div className="text-2xl font-bold">{feasibilityResult.analysis.recency}</div>
                </div>
                <div className="bg-background border border-border rounded-lg p-4">
                  <div className="text-sm text-muted-foreground">Source Weight</div>
                  <div className="text-2xl font-bold">{feasibilityResult.breakdown.source_weight.toFixed(2)}</div>
                </div>
              </div>

              <div className="bg-background border border-border rounded-lg p-4">
                <h4 className="font-medium mb-3">Recommendations</h4>
                <ul className="space-y-2">
                  {feasibilityResult.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-primary">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Insights Generator Tab */}
      {activeTab === 'insights' && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Actionable Insights Generator</h2>
          <p className="text-muted-foreground mb-6">
            Generate comprehensive business insights, market opportunities, and recommended actions from your signal.
          </p>

          {renderSignalForm()}

          <div className="flex gap-4">
            <button
              type="button"
              onClick={generateInsights}
              disabled={generatingInsights}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {generatingInsights ? 'Generating Insights...' : 'Generate Actionable Insights'}
            </button>

            <button
              type="button"
              onClick={ingestSignal}
              disabled={ingesting}
              className="bg-secondary text-secondary-foreground px-6 py-2 rounded-lg hover:bg-secondary/90 transition-colors disabled:opacity-50"
            >
              {ingesting ? 'Ingesting...' : 'Ingest Signal'}
            </button>
          </div>

          {/* Insights Results */}
          {insightsResult && (
            <div className="mt-6 space-y-6">
              {/* Opportunity Assessment */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 border border-green-500/30 rounded-lg p-4">
                  <div className="text-sm text-green-400 mb-1">Opportunity Score</div>
                  <div className="text-3xl font-bold text-green-500">{insightsResult.opportunity_assessment.score}%</div>
                  <div className="text-sm text-green-400/70">{insightsResult.opportunity_assessment.rating}</div>
                </div>
                <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/30 rounded-lg p-4">
                  <div className="text-sm text-blue-400 mb-1">Market Potential</div>
                  <div className="text-3xl font-bold text-blue-500">{insightsResult.opportunity_assessment.market_potential}</div>
                  <div className="text-sm text-blue-400/70">Based on signal analysis</div>
                </div>
                <div className={`bg-gradient-to-br rounded-lg p-4 ${
                  insightsResult.risk_analysis.risk_level === 'Low'
                    ? 'from-green-500/10 to-green-600/5 border border-green-500/30'
                    : insightsResult.risk_analysis.risk_level === 'Medium'
                    ? 'from-yellow-500/10 to-yellow-600/5 border border-yellow-500/30'
                    : 'from-red-500/10 to-red-600/5 border border-red-500/30'
                }`}>
                  <div className={`text-sm mb-1 ${getRiskColor(insightsResult.risk_analysis.risk_level)}`}>Risk Level</div>
                  <div className={`text-3xl font-bold ${getRiskColor(insightsResult.risk_analysis.risk_level)}`}>
                    {insightsResult.risk_analysis.risk_level}
                  </div>
                  <div className={`text-sm opacity-70 ${getRiskColor(insightsResult.risk_analysis.risk_level)}`}>
                    Score: {insightsResult.risk_analysis.risk_score}%
                  </div>
                </div>
              </div>

              {/* Market Insights */}
              <div className="bg-background border border-border rounded-lg p-4">
                <h4 className="font-semibold mb-4 text-lg">Market Insights</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {insightsResult.market_insights.map((insight, i) => (
                    <div key={i} className="border border-border/50 rounded-lg p-3">
                      <div className="text-xs text-primary font-medium mb-1">{insight.category}</div>
                      <div className="text-sm">{insight.insight}</div>
                      <div className="text-xs text-muted-foreground mt-1">Confidence: {insight.confidence}%</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Actions */}
              <div className="bg-background border border-border rounded-lg p-4">
                <h4 className="font-semibold mb-4 text-lg">Recommended Actions</h4>
                <div className="space-y-3">
                  {insightsResult.recommended_actions.map((action, i) => (
                    <div key={i} className="border border-border/50 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`text-xs font-medium px-2 py-1 rounded ${getPriorityColor(action.priority)}`}>
                          {action.priority} Priority
                        </span>
                        <span className="font-medium">{action.action}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{action.description}</p>
                      <div className="flex gap-4 text-xs text-muted-foreground">
                        <span>Timeline: <span className="text-foreground">{action.timeline}</span></span>
                        <span>Resources: <span className="text-foreground">{action.resources}</span></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timing & Resources */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-background border border-border rounded-lg p-4">
                  <h4 className="font-semibold mb-3">Timing Recommendations</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Action Window:</span>
                      <span className="font-medium">{insightsResult.timing_recommendations.optimal_action_window}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Market Timing:</span>
                      <span className="font-medium">{insightsResult.timing_recommendations.market_timing}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Urgency:</span>
                      <span className={`font-medium ${
                        insightsResult.timing_recommendations.urgency_level === 'Act Now' ? 'text-red-500' :
                        insightsResult.timing_recommendations.urgency_level === 'Plan Soon' ? 'text-yellow-500' : 'text-green-500'
                      }`}>{insightsResult.timing_recommendations.urgency_level}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-background border border-border rounded-lg p-4">
                  <h4 className="font-semibold mb-3">Resource Allocation</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Budget:</span>
                      <span className="font-medium">{insightsResult.resource_allocation.recommended_budget_allocation}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Est. ROI:</span>
                      <span className="font-medium text-green-500">{insightsResult.resource_allocation.estimated_roi_potential}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Team Focus: </span>
                      <span className="font-medium">{insightsResult.resource_allocation.team_focus.join(', ')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Next Steps */}
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 rounded-lg p-4">
                <h4 className="font-semibold mb-3 text-primary">Next Steps</h4>
                <ol className="space-y-2">
                  {insightsResult.next_steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className="flex-shrink-0 w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Risk Factors */}
              {insightsResult.risk_analysis.risk_factors.length > 0 && (
                <div className="bg-background border border-border rounded-lg p-4">
                  <h4 className="font-semibold mb-3">Risk Factors to Consider</h4>
                  <ul className="space-y-2">
                    {insightsResult.risk_analysis.risk_factors.map((factor, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-yellow-500">⚠</span>
                        <span>{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
