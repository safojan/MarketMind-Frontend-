'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const SIGNAL_SOURCES = [
  { id: 'google_trends', name: 'Google Trends', description: 'Search volume and trending topics from Google', icon: '📊' },
  { id: 'social_media', name: 'Social Media', description: 'Mentions and sentiment from Twitter, Reddit, etc.', icon: '📱' },
  { id: 'news', name: 'News & Media', description: 'News articles and press coverage', icon: '📰' },
  { id: 'competitor', name: 'Competitor Intel', description: 'Competitor activity monitoring', icon: '🎯' },
  { id: 'events', name: 'Events & Calendar', description: 'Industry events and conferences', icon: '📅' },
  { id: 'external_data', name: 'External APIs', description: 'Third-party data sources and APIs', icon: '🔌' },
  { id: 'internal', name: 'Internal Data', description: 'Your business metrics and KPIs', icon: '📈' },
  { id: 'weather', name: 'Weather Data', description: 'Weather patterns and forecasts', icon: '🌤️' },
  { id: 'infrastructure', name: 'Infrastructure', description: 'Infrastructure and facility data', icon: '🏗️' },
  { id: 'user_input', name: 'Manual Input', description: 'Manually entered signals and observations', icon: '✏️' },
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

export default function AddSignalPage() {
  const router = useRouter();
  const [step, setStep] = useState<'source' | 'configure' | 'confirm'>('source');
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    business_id: 'default-business',
    signal_type: 'search_volume',
    topic_keywords: '',
    raw_volume: '10000',
    confidence_score: '0.85',
    geographic_scope: 'global',
    description: '',
  });

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

  const handleSourceSelect = (sourceId: string) => {
    setSelectedSource(sourceId);
    setStep('configure');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!selectedSource) return;

    setSubmitting(true);
    setError(null);

    try {
      const keywords = formData.topic_keywords
        .split(',')
        .map((k) => k.trim())
        .filter((k) => k.length > 0);

      const payload = {
        business_id: formData.business_id,
        source: selectedSource,
        signal_type: formData.signal_type,
        topic_keywords: keywords.length > 0 ? keywords : ['market signal'],
        raw_volume: parseFloat(formData.raw_volume) || 0,
        confidence_score: parseFloat(formData.confidence_score) || 0.5,
        geographic_scope: formData.geographic_scope,
        timestamp: new Date().toISOString(),
      };

      const response = await fetch(`${API_BASE_URL}/api/v1/signals/ingest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => router.push('/signals'), 2000);
      } else {
        const errorData = await response.json();
        setError(errorData.detail || 'Failed to add signal');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add signal');
    } finally {
      setSubmitting(false);
    }
  };

  const selectedSourceInfo = SIGNAL_SOURCES.find((s) => s.id === selectedSource);

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Add Data Source</h1>
        <p className="text-muted-foreground">Connect a new signal source to start collecting market intelligence</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center mb-8">
        {['source', 'configure', 'confirm'].map((s, i) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step === s
                  ? 'bg-primary text-primary-foreground'
                  : ['source', 'configure', 'confirm'].indexOf(step) > i
                  ? 'bg-green-500 text-white'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {i + 1}
            </div>
            <span className={`ml-2 text-sm ${step === s ? 'font-medium' : 'text-muted-foreground'}`}>
              {s === 'source' ? 'Select Source' : s === 'configure' ? 'Configure' : 'Confirm'}
            </span>
            {i < 2 && <div className="w-12 h-px bg-border mx-4" />}
          </div>
        ))}
      </div>

      {/* Success Message */}
      {success && (
        <div className="bg-green-500/10 border border-green-500 text-green-500 px-6 py-4 rounded-lg mb-6">
          <p className="font-bold">Signal Added Successfully!</p>
          <p>Redirecting to signals page...</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-destructive/10 border border-destructive text-destructive px-6 py-4 rounded-lg mb-6">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      )}

      {/* Step 1: Select Source */}
      {step === 'source' && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Select Data Source</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SIGNAL_SOURCES.map((source) => (
              <button
                key={source.id}
                type="button"
                onClick={() => handleSourceSelect(source.id)}
                className="flex items-start gap-4 p-4 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-left"
              >
                <span className="text-2xl">{source.icon}</span>
                <div>
                  <h3 className="font-medium">{source.name}</h3>
                  <p className="text-sm text-muted-foreground">{source.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Configure Signal */}
      {step === 'configure' && selectedSourceInfo && (
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">{selectedSourceInfo.icon}</span>
            <div>
              <h2 className="text-xl font-semibold">{selectedSourceInfo.name}</h2>
              <p className="text-sm text-muted-foreground">{selectedSourceInfo.description}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="business_id" className="block text-sm font-medium mb-1">
                Business ID
              </label>
              <input
                type="text"
                id="business_id"
                name="business_id"
                value={formData.business_id}
                onChange={handleInputChange}
                className="w-full bg-background border border-border rounded px-3 py-2"
              />
            </div>

            <div>
              <label htmlFor="signal_type" className="block text-sm font-medium mb-1">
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
                    {t.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="topic_keywords" className="block text-sm font-medium mb-1">
                Topic Keywords (comma-separated)
              </label>
              <textarea
                id="topic_keywords"
                name="topic_keywords"
                value={formData.topic_keywords}
                onChange={handleInputChange}
                placeholder="e.g., AI, machine learning, automation"
                className="w-full bg-background border border-border rounded px-3 py-2 h-20"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="raw_volume" className="block text-sm font-medium mb-1">
                  Estimated Volume
                </label>
                <input
                  type="number"
                  id="raw_volume"
                  name="raw_volume"
                  value={formData.raw_volume}
                  onChange={handleInputChange}
                  className="w-full bg-background border border-border rounded px-3 py-2"
                />
              </div>
              <div>
                <label htmlFor="confidence_score" className="block text-sm font-medium mb-1">
                  Confidence Score (0-1)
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
            </div>

            <div>
              <label htmlFor="geographic_scope" className="block text-sm font-medium mb-1">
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

            <div>
              <label htmlFor="description" className="block text-sm font-medium mb-1">
                Description (optional)
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Additional notes about this signal source"
                className="w-full bg-background border border-border rounded px-3 py-2 h-20"
              />
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button
              type="button"
              onClick={() => setStep('source')}
              className="px-6 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep('confirm')}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 'confirm' && selectedSourceInfo && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-6">Confirm Signal Configuration</h2>

          <div className="bg-background border border-border rounded-lg p-4 mb-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Source:</span>
                <span className="ml-2 font-medium">{selectedSourceInfo.name}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Type:</span>
                <span className="ml-2 font-medium">{formData.signal_type.replace(/_/g, ' ')}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Keywords:</span>
                <span className="ml-2 font-medium">{formData.topic_keywords || 'None specified'}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Volume:</span>
                <span className="ml-2 font-medium">{formData.raw_volume}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Confidence:</span>
                <span className="ml-2 font-medium">{(parseFloat(formData.confidence_score) * 100).toFixed(0)}%</span>
              </div>
              <div>
                <span className="text-muted-foreground">Scope:</span>
                <span className="ml-2 font-medium capitalize">{formData.geographic_scope}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep('configure')}
              className="px-6 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              {submitting ? 'Adding Signal...' : 'Add Signal'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
