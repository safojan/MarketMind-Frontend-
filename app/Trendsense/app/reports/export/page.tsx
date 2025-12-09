'use client';

import { useState } from 'react';

interface ReportConfig {
  name: string;
  description: string;
  sections: string[];
  format: 'pdf' | 'csv' | 'json' | 'xlsx';
  dateRange: 'last_7_days' | 'last_30_days' | 'last_90_days' | 'custom';
  includeCharts: boolean;
}

const REPORT_TEMPLATES = [
  {
    id: 'executive_summary',
    name: 'Executive Summary',
    description: 'High-level overview of market trends and opportunities',
    icon: '📊',
    sections: ['market_overview', 'top_opportunities', 'key_metrics', 'recommendations'],
  },
  {
    id: 'signal_analysis',
    name: 'Signal Analysis Report',
    description: 'Detailed breakdown of all captured market signals',
    icon: '📡',
    sections: ['signal_statistics', 'source_breakdown', 'strength_analysis', 'trending_topics'],
  },
  {
    id: 'competitive_intel',
    name: 'Competitive Intelligence',
    description: 'Competitor activities and market positioning',
    icon: '🎯',
    sections: ['competitor_activities', 'market_share', 'positioning_analysis', 'threat_assessment'],
  },
  {
    id: 'trend_forecast',
    name: 'Trend Forecast Report',
    description: 'Predictive analysis of market trends',
    icon: '📈',
    sections: ['trend_clusters', 'forecasts', 'confidence_intervals', 'growth_opportunities'],
  },
  {
    id: 'marketing_roi',
    name: 'Marketing ROI Analysis',
    description: 'Attribution and return on marketing spend',
    icon: '💰',
    sections: ['channel_performance', 'attribution_data', 'roi_breakdown', 'optimization_suggestions'],
  },
  {
    id: 'full_report',
    name: 'Full Platform Report',
    description: 'Comprehensive report with all available data',
    icon: '📚',
    sections: ['all'],
  },
];

const EXPORT_FORMATS = [
  { id: 'pdf', name: 'PDF Document', icon: '📄', description: 'Best for sharing and presentations' },
  { id: 'xlsx', name: 'Excel Spreadsheet', icon: '📗', description: 'Best for data analysis' },
  { id: 'csv', name: 'CSV File', icon: '📝', description: 'Universal data format' },
  { id: 'json', name: 'JSON Data', icon: '🔧', description: 'For API integration' },
];

export default function ExportReportPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [format, setFormat] = useState<string>('pdf');
  const [dateRange, setDateRange] = useState<string>('last_30_days');
  const [includeCharts, setIncludeCharts] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportComplete, setExportComplete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

  const handleExport = async () => {
    if (!selectedTemplate) {
      setError('Please select a report template');
      return;
    }

    setExporting(true);
    setExportProgress(0);
    setError(null);

    try {
      // Simulate export progress
      const progressInterval = setInterval(() => {
        setExportProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + 10;
        });
      }, 300);

      // Fetch data from various endpoints based on template
      const template = REPORT_TEMPLATES.find((t) => t.id === selectedTemplate);
      const reportData: Record<string, unknown> = {
        template: selectedTemplate,
        format,
        dateRange,
        includeCharts,
        generatedAt: new Date().toISOString(),
        sections: {},
      };

      // Fetch relevant data
      if (template?.sections.includes('all') || template?.sections.includes('signal_statistics')) {
        const statsRes = await fetch(`${API_BASE_URL}/api/v1/signals/statistics`);
        if (statsRes.ok) {
          reportData.signalStatistics = await statsRes.json();
        }
      }

      if (template?.sections.includes('all') || template?.sections.includes('trend_clusters')) {
        const clustersRes = await fetch(`${API_BASE_URL}/api/v1/clusters`);
        if (clustersRes.ok) {
          reportData.trendClusters = await clustersRes.json();
        }
      }

      if (template?.sections.includes('all') || template?.sections.includes('forecasts')) {
        const forecastsRes = await fetch(`${API_BASE_URL}/api/v1/forecasts`);
        if (forecastsRes.ok) {
          reportData.forecasts = await forecastsRes.json();
        }
      }

      if (template?.sections.includes('all') || template?.sections.includes('top_opportunities')) {
        const oppsRes = await fetch(`${API_BASE_URL}/api/v1/opportunities`);
        if (oppsRes.ok) {
          reportData.opportunities = await oppsRes.json();
        }
      }

      clearInterval(progressInterval);
      setExportProgress(100);

      // Create downloadable file
      const filename = `trendsense_${selectedTemplate}_${new Date().toISOString().split('T')[0]}.${format}`;

      if (format === 'json') {
        const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
        downloadBlob(blob, filename);
      } else if (format === 'csv') {
        // Convert to CSV format
        const csvContent = convertToCSV(reportData);
        const blob = new Blob([csvContent], { type: 'text/csv' });
        downloadBlob(blob, filename);
      } else {
        // For PDF/XLSX, create a summary JSON for now
        const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
        downloadBlob(blob, filename.replace(`.${format}`, '.json'));
      }

      setExportComplete(true);
      setTimeout(() => {
        setExportComplete(false);
        setExportProgress(0);
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed');
    } finally {
      setExporting(false);
    }
  };

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const convertToCSV = (data: Record<string, unknown>): string => {
    const lines: string[] = ['Section,Key,Value'];

    const flatten = (obj: unknown, prefix = ''): void => {
      if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
        Object.entries(obj as Record<string, unknown>).forEach(([key, value]) => {
          flatten(value, prefix ? `${prefix}.${key}` : key);
        });
      } else {
        lines.push(`"${prefix}","${String(obj)}"`);
      }
    };

    flatten(data);
    return lines.join('\n');
  };

  const selectedTemplateInfo = REPORT_TEMPLATES.find((t) => t.id === selectedTemplate);

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Export Report</h1>
        <p className="text-muted-foreground">Generate and download comprehensive market intelligence reports</p>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Success */}
      {exportComplete && (
        <div className="bg-green-500/10 border border-green-500 text-green-500 px-4 py-3 rounded-lg mb-6">
          Report exported successfully! Check your downloads folder.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Templates */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Select Report Template</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {REPORT_TEMPLATES.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`flex items-start gap-3 p-4 border rounded-lg text-left transition-colors ${
                    selectedTemplate === template.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <span className="text-2xl">{template.icon}</span>
                  <div>
                    <h3 className="font-medium">{template.name}</h3>
                    <p className="text-sm text-muted-foreground">{template.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Export Format */}
          <div className="bg-card border border-border rounded-lg p-6 mt-6">
            <h2 className="text-xl font-semibold mb-4">Export Format</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {EXPORT_FORMATS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFormat(f.id)}
                  className={`flex flex-col items-center p-4 border rounded-lg transition-colors ${
                    format === f.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                  }`}
                >
                  <span className="text-2xl mb-2">{f.icon}</span>
                  <span className="font-medium text-sm">{f.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-lg p-6 sticky top-6">
            <h2 className="text-xl font-semibold mb-4">Export Options</h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="dateRange" className="block text-sm font-medium mb-2">
                  Date Range
                </label>
                <select
                  id="dateRange"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="w-full bg-background border border-border rounded px-3 py-2"
                >
                  <option value="last_7_days">Last 7 Days</option>
                  <option value="last_30_days">Last 30 Days</option>
                  <option value="last_90_days">Last 90 Days</option>
                  <option value="all_time">All Time</option>
                </select>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="includeCharts"
                  checked={includeCharts}
                  onChange={(e) => setIncludeCharts(e.target.checked)}
                  className="w-4 h-4"
                />
                <label htmlFor="includeCharts" className="text-sm">
                  Include charts and visualizations
                </label>
              </div>

              {/* Selected Template Summary */}
              {selectedTemplateInfo && (
                <div className="bg-background border border-border rounded-lg p-4 mt-4">
                  <h3 className="font-medium mb-2">Selected Report</h3>
                  <div className="flex items-center gap-2 text-sm">
                    <span>{selectedTemplateInfo.icon}</span>
                    <span>{selectedTemplateInfo.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Sections: {selectedTemplateInfo.sections.join(', ')}
                  </p>
                </div>
              )}

              {/* Export Progress */}
              {exporting && (
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Generating report...</span>
                    <span>{exportProgress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${exportProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleExport}
                disabled={!selectedTemplate || exporting}
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 mt-4"
              >
                {exporting ? 'Exporting...' : 'Export Report'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
