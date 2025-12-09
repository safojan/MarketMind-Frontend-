import Link from 'next/link';
import { TrendingUp, Brain, Target, Activity, Zap, BarChart3 } from 'lucide-react';
import MetricsOverview from '@/components/dashboard/MetricsOverview';
import RecentAlerts from '@/components/dashboard/RecentAlerts';
import QuickActions from '@/components/dashboard/QuickActions';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">
            Welcome to TrendSense
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            AI-Powered Market Intelligence Platform
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-600">All systems operational</span>
        </div>
      </div>

      {/* Metrics Overview */}
      <MetricsOverview />

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Multi-Signal Harvesting */}
        <Link href="/signals" className="block group">
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Activity className="h-6 w-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-blue-600">ACTIVE</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Multi-Signal Harvesting
            </h3>
            <p className="text-gray-600 mb-4">
              Real-time data collection from 7+ sources including Google Trends, Reddit, News, and more
            </p>
            <div className="flex items-center text-sm text-gray-500">
              <span className="font-medium">7 data sources</span>
              <span className="mx-2">•</span>
              <span>Real-time processing</span>
            </div>
          </div>
        </Link>

        {/* Trend Analysis */}
        <Link href="/trends" className="block group">
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <span className="text-sm font-medium text-green-600">READY</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Trend Analysis
            </h3>
            <p className="text-gray-600 mb-4">
              Advanced trend detection with velocity, acceleration, and momentum tracking
            </p>
            <div className="flex items-center text-sm text-gray-500">
              <span className="font-medium">HDBSCAN clustering</span>
              <span className="mx-2">•</span>
              <span>Stability tracking</span>
            </div>
          </div>
        </Link>

        {/* Forecasting */}
        <Link href="/forecasting" className="block group">
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-purple-600">ENHANCED</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              AI Forecasting
            </h3>
            <p className="text-gray-600 mb-4">
              Temporal Fusion Transformer with 20%+ accuracy improvement over baseline
            </p>
            <div className="flex items-center text-sm text-gray-500">
              <span className="font-medium">TFT + Prophet</span>
              <span className="mx-2">•</span>
              <span>Multi-horizon</span>
            </div>
          </div>
        </Link>

        {/* Recommendations */}
        <Link href="/recommendations" className="block group">
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
              <span className="text-sm font-medium text-orange-600">ACTIVE</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Smart Recommendations
            </h3>
            <p className="text-gray-600 mb-4">
              Self-learning AI recommendations with neural collaborative filtering
            </p>
            <div className="flex items-center text-sm text-gray-500">
              <span className="font-medium">11 templates</span>
              <span className="mx-2">•</span>
              <span>Self-improving</span>
            </div>
          </div>
        </Link>

        {/* Opportunities */}
        <Link href="/opportunities" className="block group">
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-red-100 rounded-lg">
                <Zap className="h-6 w-6 text-red-600" />
              </div>
              <span className="text-sm font-medium text-red-600">LIVE</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Opportunity Scoring
            </h3>
            <p className="text-gray-600 mb-4">
              Multi-factor opportunity detection and prioritization engine
            </p>
            <div className="flex items-center text-sm text-gray-500">
              <span className="font-medium">4-factor scoring</span>
              <span className="mx-2">•</span>
              <span>Priority ranking</span>
            </div>
          </div>
        </Link>

        {/* Marketing Attribution */}
        <Link href="/attribution" className="block group">
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-indigo-500">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-indigo-100 rounded-lg">
                <Brain className="h-6 w-6 text-indigo-600" />
              </div>
              <span className="text-sm font-medium text-indigo-600">READY</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Marketing Attribution
            </h3>
            <p className="text-gray-600 mb-4">
              Meridian MMM for causal uplift attribution and budget optimization
            </p>
            <div className="flex items-center text-sm text-gray-500">
              <span className="font-medium">Meridian MMM</span>
              <span className="mx-2">•</span>
              <span>ROI tracking</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentAlerts />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
