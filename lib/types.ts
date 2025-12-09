export interface Product {
  name: string
  description?: string
  price?: string | number
  currency?: string
  location?: string
  source_url?: string
  metadata?: {
    imageUrl?: string
    [key: string]: any
  }
  confidence_score?: string
  created_at?: string
}

export interface Service {
  name: string
  description?: string
  price?: string | number
  currency?: string
  location?: string
  source_url?: string
  metadata?: any
  confidence_score?: string
  created_at?: string
}

export interface ValueProposition {
  name: string
  description?: string
  price?: string | number
  currency?: string
  location?: string
  source_url?: string
  metadata?: any
  confidence_score?: string
  created_at?: string
}

export interface Business {
  business_id: number
  name: string
  website_url: string
  description: string
  phone_number?: string
  email?: string
  address?: string
  city?: string
  state?: string
  country?: string
  postal_code?: string
  business_category?: string
  industry: string
  created_at?: string
  updated_at?: string
  entities: {
    products: Product[]
    services: Service[]
    locations: Array<{ address: string; city?: string; country?: string }>
    pricing: Array<{ item: string; price: string }>
    value_propositions: ValueProposition[]
  }
  recent_crawls?: Array<{
    job_id: string
    status: string
    total_urls: number
    completed_urls: number
    progress: number
    created_at: string
    updated_at: string
  }>
  recent_changes?: Array<any>
}

export interface ScrapeJob {
  job_id: string
  business_id?: number
  status: "queued" | "processing" | "completed" | "failed"
  total_pages: number
  completed_pages?: number
  progress_percentage?: number
  created_at?: string
  updated_at?: string
  entities_extracted?: {
    total: number
    products: number
    services: number
    pricing: number
  }
  error?: string
}

export interface BackgroundJob {
  job_id: string
  status: "queued" | "processing" | "completed" | "failed"
  total_pages: number
  message: string
  status_url: string
}

export interface FreshIngestResponse {
  kind: "fresh";
  success: true;
  message?: string;
  business: Business;
  background_job: BackgroundJob | null;
}

export interface CachedIngestResponse {
  kind: "cached";
  success: true;
  message?: string;
  business_id: number;
  cached: true;
  last_updated?: string;
  background_job: null;
}

export type IngestResponse = FreshIngestResponse | CachedIngestResponse;

export interface Benchmark {
  metric: string
  value: string
  industry?: string
  source?: string
  channel?: string
  location?: string
  device?: string
  [key: string]: any // Allow additional fields from backend
}

export interface Recommendation {
  title: string
  description: string
  priority?: "high" | "medium" | "low"
  estimated_impact?: string
  category?: string
  action?: string
  [key: string]: any // Allow additional fields from backend
}

export interface CampaignGoal {
  goal_type: string
  target_value: string | number
  timeframe: string
  description?: string
  [key: string]: any
}

export interface RecommendationsResponse {
  success: boolean
  business?: Business
  industry?: string
  benchmarks?: Benchmark[]
  recommendations?: Recommendation[]
  campaign_goals?: CampaignGoal[]
  execution_plan?: any
  strategic_recommendations?: any
  [key: string]: any // Allow any additional fields from backend
}

export interface Audience {
  audience_id: string
  name: string
  type: "seed" | "lookalike"
  platform: "meta"
  size: number
  status: string
  criteria: {
    demographics?: string[]
    interests?: string[]
    behaviors?: string[]
    source_audience_id?: string
    similarity_percentage?: number
  }
}

export interface DemoState {
  step: "idle" | "scraping" | "business" | "benchmarking" | "seed-audience" | "lookalike-audience" | "complete"
  url?: string
  scrapeJob?: ScrapeJob
  business?: Business
  benchmarks?: Benchmark[]
  recommendations?: Recommendation[]
  seedAudience?: Audience
  lookalikeAudience?: Audience
  error?: string
  rawRecommendationsResponse?: any // Store full API response for debugging
}


export function isFreshIngestResponse(
  r: IngestResponse
): r is FreshIngestResponse {
  return (r as any).business !== undefined;
}