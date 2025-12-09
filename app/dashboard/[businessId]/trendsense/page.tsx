"use client";

import { use, useEffect, useState } from "react";
import Link from 'next/link';
import { TrendingUp, Brain, Target, Activity, Zap, BarChart3, Users, Settings } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { trendsenseApi } from "@/lib/trendsense-api";
import type { DashboardSummary } from "@/lib/trendsense-types";

export default function TrendSensePage({ params }: { params: Promise<{ businessId: string }> }) {
  const { businessId } = use(params);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSummary() {
      try {
        const data = await trendsenseApi.dashboard.getSummary();
        setSummary(data as DashboardSummary);
      } catch (error) {
        console.error('Failed to fetch dashboard summary:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchSummary();
  }, []);

  const features = [
    {
      title: "Multi-Signal Harvesting",
      description: "Real-time data collection from 7+ sources including Google Trends, Reddit, News, and more",
      icon: Activity,
      href: `/dashboard/${businessId}/trendsense/signals`,
      status: "ACTIVE",
      statusColor: "text-blue-600 bg-blue-100",
      borderColor: "border-blue-500",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      stats: "7 data sources • Real-time processing"
    },
    {
      title: "Trend Analysis",
      description: "Advanced trend detection with velocity, acceleration, and momentum tracking",
      icon: TrendingUp,
      href: `/dashboard/${businessId}/trendsense/trends`,
      status: "READY",
      statusColor: "text-green-600 bg-green-100",
      borderColor: "border-green-500",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      stats: "HDBSCAN clustering • Stability tracking"
    },
    {
      title: "AI Forecasting",
      description: "Temporal Fusion Transformer with 20%+ accuracy improvement over baseline",
      icon: BarChart3,
      href: `/dashboard/${businessId}/trendsense/forecasting`,
      status: "ENHANCED",
      statusColor: "text-purple-600 bg-purple-100",
      borderColor: "border-purple-500",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      stats: "TFT + Prophet • Multi-horizon"
    },
    {
      title: "Smart Recommendations",
      description: "Self-learning AI recommendations with neural collaborative filtering",
      icon: Target,
      href: `/dashboard/${businessId}/trendsense/recommendations`,
      status: "ACTIVE",
      statusColor: "text-orange-600 bg-orange-100",
      borderColor: "border-orange-500",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      stats: "11 templates • Self-improving"
    },
    {
      title: "Opportunity Scoring",
      description: "Multi-factor opportunity detection and prioritization engine",
      icon: Zap,
      href: `/dashboard/${businessId}/trendsense/opportunities`,
      status: "LIVE",
      statusColor: "text-red-600 bg-red-100",
      borderColor: "border-red-500",
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      stats: "4-factor scoring • Priority ranking"
    },
    {
      title: "Marketing Attribution",
      description: "Meridian MMM for causal uplift attribution and budget optimization",
      icon: Brain,
      href: `/dashboard/${businessId}/trendsense/attribution`,
      status: "READY",
      statusColor: "text-indigo-600 bg-indigo-100",
      borderColor: "border-indigo-500",
      iconBg: "bg-indigo-100",
      iconColor: "text-indigo-600",
      stats: "Meridian MMM • ROI tracking"
    },
    {
      title: "Competitor Analysis",
      description: "Track and analyze competitor activities and market positioning",
      icon: Users,
      href: `/dashboard/${businessId}/trendsense/competitors`,
      status: "READY",
      statusColor: "text-cyan-600 bg-cyan-100",
      borderColor: "border-cyan-500",
      iconBg: "bg-cyan-100",
      iconColor: "text-cyan-600",
      stats: "Real-time tracking • Insights"
    },
    {
      title: "Monitoring & Alerts",
      description: "Real-time monitoring with customizable alerts and notifications",
      icon: Settings,
      href: `/dashboard/${businessId}/trendsense/monitoring`,
      status: "ACTIVE",
      statusColor: "text-gray-600 bg-gray-100",
      borderColor: "border-gray-500",
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      stats: "Custom alerts • Notifications"
    }
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            TrendSense
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            AI-Powered Market Intelligence Platform
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-muted-foreground">
            {loading ? 'Loading...' : 'All systems operational'}
          </span>
        </div>
      </div>

      {/* Summary Stats */}
      {!loading && summary && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-sm text-muted-foreground mb-1">Total Signals</div>
              <div className="text-3xl font-bold">{summary.total_signals}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-sm text-muted-foreground mb-1">Active Clusters</div>
              <div className="text-3xl font-bold">{summary.active_clusters}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-sm text-muted-foreground mb-1">Opportunities</div>
              <div className="text-3xl font-bold">{summary.active_opportunities}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-sm text-muted-foreground mb-1">Recommendations</div>
              <div className="text-3xl font-bold">{summary.total_recommendations || 0}</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link key={feature.title} href={feature.href} className="block group">
              <Card className={`hover:shadow-lg transition-shadow border-l-4 ${feature.borderColor}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 ${feature.iconBg} rounded-lg`}>
                      <Icon className={`h-6 w-6 ${feature.iconColor}`} />
                    </div>
                    <span className={`text-sm font-medium px-2 py-1 rounded ${feature.statusColor}`}>
                      {feature.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-sm text-muted-foreground">
                    {feature.stats}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
