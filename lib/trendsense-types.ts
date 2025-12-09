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
  timestamp: string;
  confidence_score: number;
  processing_timestamp: string;
  metadata: Record<string, any>;
}

export interface SignalsResponse {
  signals: Signal[];
  count: number;
  limit: number;
  offset: number;
}

export interface SignalStatistics {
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
  metrics: {
    signal_count: number;
    strength_score: number;
    momentum_score: number;
    volatility_score: number;
    stability_score: number | null;
    growth_rate: number | null;
  };
  lifecycle_stage: 'emerging' | 'growing' | 'mature' | 'declining' | 'dormant';
  first_seen: string;
  last_updated: string;
  last_signal_timestamp: string | null;
  metadata: Record<string, any>;
}

export interface ClustersResponse {
  clusters: Cluster[];
  count: number;
  is_sample_data?: boolean;
}

// Forecast Types
export interface Forecast {
  forecast_id: string;
  cluster_id: string;
  business_id: string;
  forecast_type: string;
  model_type: string;
  topic_name?: string;
  forecast_date?: string;
  prediction_date?: string;
  predicted_value?: number;
  forecast_value?: number;
  confidence_interval?: {
    lower: number;
    upper: number;
  };
  confidence_interval_lower?: number;
  confidence_interval_upper?: number;
  confidence_score: number;
  trend_direction: string;
  created_at: string;
  metadata: Record<string, any>;
}

export interface ForecastsResponse {
  forecasts: Forecast[];
  count: number;
  is_sample_data?: boolean;
}

// Opportunity Types
export interface Opportunity {
  opportunity_id: string;
  cluster_id: string;
  business_id: string;
  opportunity_type: string;
  title: string;
  description: string;
  composite_score?: number;
  score: number;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'identified' | 'analyzing' | 'ready' | 'actioned' | 'monitored';
  identified_at?: string;
  created_at: string;
  updated_at: string;
  metadata: Record<string, any>;
}

export interface OpportunitiesResponse {
  opportunities?: Opportunity[];
  high_priority_opportunities?: Opportunity[];
  count: number;
}

// Competitor Types
export interface CompetitorActivity {
  id: string;
  competitor_name: string;
  activity_type: string;
  description: string;
  threat_level: string;
  detected_at: string;
}

export interface CompetitorActivitiesResponse {
  activities: CompetitorActivity[];
  count: number;
}

// Recommendation Types
export interface Recommendation {
  recommendation_id: string;
  summary: string;
  priority: 'high' | 'medium' | 'low';
}

// Health Types
export interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  service: string;
  version: string;
}
