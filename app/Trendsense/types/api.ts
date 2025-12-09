/**
 * TypeScript type definitions for TrendSense API responses
 */

// Dashboard Types
export interface DashboardSummary {
  total_signals: number;
  active_clusters: number;
  active_opportunities: number;
  total_recommendations?: number;
  last_updated: string;
}

export interface AnalyticsDashboard {
  summary: {
    total_signals: number;
    total_clusters: number;
    active_clusters: number;
    total_forecasts: number;
    total_opportunities: number;
  };
  signal_stats: {
    daily_average: number;
    avg_strength: number;
  };
  cluster_stats: {
    active_percentage: number;
  };
  time_range_days: number;
  timestamp: string;
}

// Signal Types
export interface Signal {
  signal_id: string;
  source: string;
  signal_type: string;
  business_id: string;
  topic_keywords: string[];
  signal_strength: number;
  raw_volume: number;
  geographic_scope: string;
  geographic_location: string | null;
  timestamp: string;
  confidence_score: number;
  processing_timestamp: string;
  normalized_keywords: string;
  weight: number;
  metadata: Record<string, any>;
}

export interface SignalsResponse {
  signals: Signal[];
  count: number;
  limit: number;
  offset: number;
  business_id: string | null;
}

export interface SignalStats {
  total_count: number;
  source_breakdown: Record<string, number>;
  average_signal_strength: number;
  query_start_time: string | null;
  query_end_time: string | null;
}

// Cluster Types
export interface Cluster {
  cluster_id: string;
  cluster_name: string | null;
  representative_keywords: string[];
  business_ids: string[];
  centroid_embedding: number[] | null;
  embedding_model: string | null;
  metrics: {
    signal_count: number;
    strength_score: number;
    momentum_score: number;
    volatility_score: number;
    stability_score: number | null;
    silhouette_score: number | null;
    cohesion_score: number | null;
    separation_score: number | null;
    growth_rate: number | null;
    decay_rate: number | null;
  };
  lifecycle_stage: 'emerging' | 'growing' | 'mature' | 'declining' | 'dormant';
  stability_events: any[];
  geographic_scope: string | null;
  geographic_locations: string[];
  first_seen: string;
  last_updated: string;
  last_signal_timestamp: string | null;
  creation_method: string;
  metadata: Record<string, any>;
}

export interface ClustersResponse {
  clusters: Cluster[];
  count: number;
}

export interface ClusterStatistics {
  total_clusters: number;
  active_clusters: number;
  inactive_clusters: number;
  total_signals: number;
  average_signals_per_cluster: number;
  average_strength_score: number;
  business_id: string | null;
  timestamp: string;
}

// Forecast Types
export interface Forecast {
  forecast_id: string;
  cluster_id: string;
  business_id: string;
  forecast_type: string;
  model_type: string;
  horizon_days: number;
  predictions: Array<{
    date: string;
    value: number;
    lower_bound: number;
    upper_bound: number;
    confidence: number;
  }>;
  metrics: {
    mae: number;
    rmse: number;
    mape: number;
  };
  confidence_level: number;
  created_at: string;
  metadata: Record<string, any>;
}

export interface ForecastsResponse {
  forecasts: Forecast[];
  count: number;
}

export interface ForecastAccuracy {
  total_forecasts: number;
  accuracy_metrics: {
    mape: number;
    rmse: number;
    mae: number;
    average_confidence: number;
  };
  by_model: Record<string, {
    count: number;
    average_confidence: number;
    mape: number;
    rmse: number;
    mae: number;
  }>;
}

// Opportunity Types
export interface Opportunity {
  opportunity_id: string;
  cluster_id: string;
  business_id: string;
  opportunity_type: string;
  title: string;
  description: string;
  score: number;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'identified' | 'analyzing' | 'ready' | 'actioned' | 'monitored';
  factors: {
    trend_strength: number;
    forecast_confidence: number;
    business_relevance: number;
    time_sensitivity: number;
  };
  created_at: string;
  updated_at: string;
  metadata: Record<string, any>;
}

export interface OpportunitiesResponse {
  opportunities: Opportunity[];
  count: number;
}

// Recommendation Types
export interface Recommendation {
  recommendation_id: string;
  summary: string;
  priority: 'high' | 'medium' | 'low';
}

export interface ActionsResponse {
  recommendations: Recommendation[];
  count: number;
}

export interface ActionPlan {
  plan_id: string;
  status: string;
  actions_count: number;
}

// Intelligence Types
export interface UnifiedIntelligence {
  period: {
    start: string;
    end: string;
    days: number;
  };
  unified_scores: {
    overall: number;
    market_health: number;
    growth_potential: number;
    marketing_effectiveness: number;
    rating: string;
  };
  market_intelligence: {
    signals: {
      current_count: number;
      historical_count: number;
      avg_strength: number;
      avg_confidence: number;
    };
    trends: {
      direction: string;
      velocity: number;
      strength: number;
    };
  };
}

// Marketing Attribution Types
export interface MarketingSpend {
  spend_id: string;
  business_id: string;
  channel: string;
  amount: number;
  date: string;
  campaign_id: string | null;
}

export interface MarketingCampaign {
  campaign_id: string;
  business_id: string;
  name: string;
  channel: string;
  start_date: string;
  end_date: string | null;
  budget: number;
  status: string;
}

// Health & Monitoring Types
export interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  service: string;
  version: string;
  health_score: number;
  uptime_seconds: number;
  database?: {
    status: string;
  };
  data_sources?: {
    enabled: boolean;
    count: number;
  };
}

// API Response Wrappers
export interface ApiResponse<T> {
  data: T;
  status: string;
  message?: string;
}

// Error Types
export interface ApiError {
  status: number;
  message: string;
  details?: any;
}
