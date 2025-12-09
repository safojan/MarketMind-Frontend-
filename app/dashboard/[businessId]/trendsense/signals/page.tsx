'use client';

import { use, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Loader2, TrendingUp, AlertCircle, CheckCircle2, Zap } from 'lucide-react';
import { trendsenseApi } from "@/lib/trendsense-api";
import { sanitizeBusinessId } from "@/lib/business-to-trendsense";
import type { Signal, SignalStatistics, SignalsResponse } from "@/lib/trendsense-types";

const SIGNAL_SOURCES = [
  'google_trends', 'social_media', 'news', 'events', 'competitor',
  'internal', 'external_data', 'user_input', 'weather', 'infrastructure',
];

const SIGNAL_TYPES = [
  'search_volume', 'social_mention', 'news_mention', 'event_occurrence',
  'competitor_activity', 'business_metric', 'user_behavior', 'weather_event',
  'search_trend', 'forecast', 'alert',
];

export default function SignalsPage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  const sanitizedBusinessId = sanitizeBusinessId(businessId);
  
  const [stats, setStats] = useState<SignalStatistics | null>(null);
  const [signals, setSignals] = useState<Signal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'tester' | 'add'>('overview');
  
  // Form state for adding new signals
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    source: 'internal',
    signal_type: 'business_metric',
    topic_keywords: '',
    raw_volume: '100',
    confidence_score: '0.85',
    geographic_scope: 'global',
  });

  useEffect(() => {
    fetchData();
  }, [sanitizedBusinessId]);

  async function fetchData() {
    try {
      const [statsData, signalsData] = await Promise.all([
        trendsenseApi.signals.getStats({ business_id: sanitizedBusinessId }),
        trendsenseApi.signals.list({ business_id: sanitizedBusinessId, limit: 20 })
      ]);

      setStats(statsData as SignalStatistics);
      const signalsResponse = signalsData as SignalsResponse;
      setSignals(signalsResponse.signals || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSubmitSuccess(null);
  };

  const handleSubmitSignal = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSubmitSuccess(null);

    try {
      const keywords = formData.topic_keywords
        .split(',')
        .map(k => k.trim().toLowerCase().substring(0, 100))
        .filter(k => k.length > 0);

      if (keywords.length === 0) {
        throw new Error('Please provide at least one keyword');
      }

      const payload = {
        business_id: sanitizedBusinessId,
        source: formData.source,
        signal_type: formData.signal_type,
        topic_keywords: keywords,
        raw_volume: parseFloat(formData.raw_volume) || 100,
        confidence_score: parseFloat(formData.confidence_score) || 0.85,
        geographic_scope: formData.geographic_scope,
        timestamp: new Date().toISOString(),
      };

      await trendsenseApi.signals.ingest(payload);
      setSubmitSuccess('Signal successfully added!');
      
      // Reset form
      setFormData({
        source: 'internal',
        signal_type: 'business_metric',
        topic_keywords: '',
        raw_volume: '100',
        confidence_score: '0.85',
        geographic_scope: 'global',
      });
      
      // Refresh data
      setTimeout(() => {
        fetchData();
      }, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add signal');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Signals Harvesting</h1>
        <p className="text-muted-foreground">Multi-source data collection and analysis</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b">
        <button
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
          onClick={() => setActiveTab('add')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'add'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          Add Signal
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Success Display */}
      {submitSuccess && (
        <Alert className="border-green-500 bg-green-50">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-600">{submitSuccess}</AlertDescription>
        </Alert>
      )}

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Signals</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{stats?.total_count || 0}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">
                  {stats?.source_breakdown ? Object.keys(stats.source_breakdown).length : 0}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg Strength</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">
                  {stats?.average_signal_strength ? stats.average_signal_strength.toFixed(2) : '0.00'}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Displayed</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{signals.length}</p>
              </CardContent>
            </Card>
          </div>

          {/* Source Breakdown */}
          {stats?.source_breakdown && Object.keys(stats.source_breakdown).length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Source Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {Object.entries(stats.source_breakdown).map(([source, count]) => (
                    <div key={source} className="border rounded-lg p-3">
                      <div className="text-sm text-muted-foreground capitalize">
                        {source.replace(/_/g, ' ')}
                      </div>
                      <div className="text-2xl font-bold">{count}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Latest Signals */}
          <Card>
            <CardHeader>
              <CardTitle>Latest Signals</CardTitle>
            </CardHeader>
            <CardContent>
              {signals.length === 0 ? (
                <div className="text-center py-8">
                  <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">No signals available yet.</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    Sync your business data or add signals manually to get started.
                  </p>
                  <Button onClick={() => setActiveTab('add')}>
                    Add Your First Signal
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {signals.map((signal) => (
                    <div key={signal.signal_id} className="border rounded-lg p-4 hover:border-primary/50 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex gap-2 flex-wrap">
                          <Badge variant="secondary" className="capitalize">
                            {signal.source.replace(/_/g, ' ')}
                          </Badge>
                          <Badge variant="outline" className="capitalize">
                            {signal.signal_type.replace(/_/g, ' ')}
                          </Badge>
                        </div>
                        <span className="text-sm text-muted-foreground whitespace-nowrap ml-2">
                          {new Date(signal.timestamp).toLocaleString()}
                        </span>
                      </div>
                      
                      <div className="mb-3">
                        <div className="text-sm font-medium mb-1">Keywords:</div>
                        <div className="flex flex-wrap gap-1">
                          {signal.topic_keywords?.map((kw, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {kw}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Strength:</span>
                          <span className="ml-2 font-medium">{signal.signal_strength?.toFixed(2) || '0.00'}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Confidence:</span>
                          <span className="ml-2 font-medium">{((signal.confidence_score || 0) * 100).toFixed(0)}%</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Volume:</span>
                          <span className="ml-2 font-medium">{signal.raw_volume || 'N/A'}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Scope:</span>
                          <span className="ml-2 font-medium capitalize">{signal.geographic_scope || 'global'}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {/* Add Signal Tab */}
      {activeTab === 'add' && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Signal</CardTitle>
            <p className="text-sm text-muted-foreground">
              Manually add a market signal to your business intelligence
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitSignal} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="source" className="block text-sm font-medium mb-2">
                    Source
                  </label>
                  <select
                    id="source"
                    name="source"
                    value={formData.source}
                    onChange={handleInputChange}
                    className="w-full bg-background border border-border rounded px-3 py-2"
                  >
                    {SIGNAL_SOURCES.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="signal_type" className="block text-sm font-medium mb-2">
                    Signal Type
                  </label>
                  <select
                    id="signal_type"
                    name="signal_type"
                    value={formData.signal_type}
                    onChange={handleInputChange}
                    className="w-full bg-background border border-border rounded px-3 py-2"
                  >
                    {SIGNAL_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="topic_keywords" className="block text-sm font-medium mb-2">
                  Keywords (comma-separated, max 100 chars each)
                </label>
                <textarea
                  id="topic_keywords"
                  name="topic_keywords"
                  value={formData.topic_keywords}
                  onChange={handleInputChange}
                  placeholder="e.g., sustainable fashion, eco-friendly, organic cotton"
                  className="w-full bg-background border border-border rounded px-3 py-2 h-24"
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Enter keywords that describe this market signal
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="raw_volume" className="block text-sm font-medium mb-2">
                    Volume/Metric
                  </label>
                  <input
                    type="number"
                    id="raw_volume"
                    name="raw_volume"
                    value={formData.raw_volume}
                    onChange={handleInputChange}
                    placeholder="100"
                    className="w-full bg-background border border-border rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label htmlFor="confidence_score" className="block text-sm font-medium mb-2">
                    Confidence (0-1)
                  </label>
                  <input
                    type="number"
                    id="confidence_score"
                    name="confidence_score"
                    value={formData.confidence_score}
                    onChange={handleInputChange}
                    step="0.05"
                    min="0"
                    max="1"
                    className="w-full bg-background border border-border rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label htmlFor="geographic_scope" className="block text-sm font-medium mb-2">
                    Geographic Scope
                  </label>
                  <select
                    id="geographic_scope"
                    name="geographic_scope"
                    value={formData.geographic_scope}
                    onChange={handleInputChange}
                    className="w-full bg-background border border-border rounded px-3 py-2"
                  >
                    <option value="global">Global</option>
                    <option value="country">Country</option>
                    <option value="region">Region</option>
                    <option value="city">City</option>
                    <option value="local">Local</option>
                  </select>
                </div>
              </div>

              <Separator />

              <div className="flex gap-4">
                <Button type="submit" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Adding Signal...
                    </>
                  ) : (
                    <>
                      <Zap className="h-4 w-4 mr-2" />
                      Add Signal
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveTab('overview')}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
