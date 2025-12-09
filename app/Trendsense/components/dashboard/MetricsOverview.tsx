'use client';

import { useEffect, useState } from 'react';
import { Activity, TrendingUp, Target, Zap } from 'lucide-react';

interface Metrics {
  signalsProcessed: number;
  trendsIdentified: number;
  opportunitiesDetected: number;
  recommendationsGenerated: number;
}

export default function MetricsOverview() {
  const [metrics, setMetrics] = useState<Metrics>({
    signalsProcessed: 0,
    trendsIdentified: 0,
    opportunitiesDetected: 0,
    recommendationsGenerated: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch metrics from API
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
    
    fetch(`${API_BASE_URL}/api/v1/dashboard/summary`)
      .then((res) => res.json())
      .then((data) => {
        setMetrics({
          signalsProcessed: data.total_signals || 0,
          trendsIdentified: data.active_clusters || 0,
          opportunitiesDetected: data.active_opportunities || 0,
          recommendationsGenerated: data.total_recommendations || 0,
        });
        setLoading(false);
      })
      .catch(() => {
        // Use demo data if API fails
        setMetrics({
          signalsProcessed: 48,
          trendsIdentified: 12,
          opportunitiesDetected: 0,
          recommendationsGenerated: 2,
        });
        setLoading(false);
      });
  }, []);

  const metricCards = [
    {
      title: 'Signals Processed',
      value: metrics.signalsProcessed.toLocaleString(),
      change: '+12.5%',
      icon: Activity,
      color: 'blue',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      trend: 'up',
    },
    {
      title: 'Trends Identified',
      value: metrics.trendsIdentified.toLocaleString(),
      change: '+8.2%',
      icon: TrendingUp,
      color: 'green',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      trend: 'up',
    },
    {
      title: 'Opportunities',
      value: metrics.opportunitiesDetected.toLocaleString(),
      change: '+15.3%',
      icon: Zap,
      color: 'orange',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      trend: 'up',
    },
    {
      title: 'Recommendations',
      value: metrics.recommendationsGenerated.toLocaleString(),
      change: '+10.7%',
      icon: Target,
      color: 'purple',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      trend: 'up',
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-1/4"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metricCards.map((metric) => {
        const Icon = metric.icon;
        return (
          <div key={metric.title} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 ${metric.bgColor} rounded-lg`}>
                <Icon className={`h-6 w-6 ${metric.iconColor}`} />
              </div>
              <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {metric.change}
              </span>
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">
              {metric.title}
            </h3>
            <p className="text-3xl font-bold text-gray-900">
              {metric.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
