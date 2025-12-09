/**
 * Type-safe API client for TrendSense backend
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new ApiError(
        response.status,
        response.statusText,
        `API request failed: ${endpoint}`
      );
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new Error(`Network error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export const trendsenseApi = {
  // Health & Monitoring
  health: {
    check: () => request('/health'),
    detailed: () => request('/api/v1/health/detailed'),
  },

  // Dashboard
  dashboard: {
    getSummary: () => request('/api/v1/dashboard/summary'),
    getAnalytics: () => request('/api/v1/analytics/dashboard'),
    getTrends: (params?: { metric?: string; period_days?: number }) =>
      request(`/api/v1/analytics/trends${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    getPerformance: (params?: { period?: string }) =>
      request(`/api/v1/analytics/performance${params ? `?${new URLSearchParams(params as any)}` : ''}`),
  },

  // Signals
  signals: {
    list: (params?: { source?: string; limit?: number; offset?: number; business_id?: string }) =>
      request(`/api/v1/signals${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    getRecent: (params?: { limit?: number }) =>
      request(`/api/v1/signals/recent${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    getStats: (params?: { business_id?: string }) =>
      request(`/api/v1/signals/statistics${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    analyzeFeasibility: (data: any) =>
      request('/api/v1/signals/analyze-feasibility', { method: 'POST', body: JSON.stringify(data) }),
    generateInsights: (data: any) =>
      request('/api/v1/signals/generate-insights', { method: 'POST', body: JSON.stringify(data) }),
    ingest: (data: any) =>
      request('/api/v1/signals/ingest', { method: 'POST', body: JSON.stringify(data) }),
  },

  // Clustering
  clustering: {
    getClusters: (params?: { business_id?: string; lifecycle_stage?: string; limit?: number }) =>
      request(`/api/v1/clustering/clusters${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    getStability: (params?: { business_id?: string }) =>
      request(`/api/v1/clustering/stability${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    getStatistics: (params?: { business_id?: string }) =>
      request(`/api/v1/clustering/statistics${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    trigger: (data: { business_id?: string; min_cluster_size?: number }) =>
      request('/api/v1/clustering/trigger', { method: 'POST', body: JSON.stringify(data) }),
  },

  // Forecasting
  forecasting: {
    list: (params?: { business_id?: string; cluster_id?: string; limit?: number }) =>
      request(`/api/v1/forecasting/forecasts${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    getModels: () => request('/api/v1/forecasting/models'),
    getAccuracy: (params?: { business_id?: string }) =>
      request(`/api/v1/forecasting/accuracy${params ? `?${new URLSearchParams(params as any)}` : ''}`),
  },

  // Opportunities
  opportunities: {
    list: (params?: { business_id?: string; priority?: string; limit?: number }) =>
      request(`/api/v1/opportunities${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    getRankings: (params?: { business_id?: string; min_score?: number; limit?: number }) =>
      request(`/api/v1/opportunities/rankings${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    getHighPriority: (params?: { business_id?: string; limit?: number }) =>
      request(`/api/v1/opportunities/high-priority${params ? `?${new URLSearchParams(params as any)}` : ''}`),
  },

  // Actions & Recommendations
  actions: {
    list: (params?: { business_id?: string }) =>
      request(`/api/v1/actions${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    create: (data: any) =>
      request('/api/v1/actions', { method: 'POST', body: JSON.stringify(data) }),
  },

  // Intelligence
  intelligence: {
    getInsights: (businessId: string) => request(`/api/v1/intelligence/insights/${businessId}`),
    getUnified: (params?: { business_id?: string; period_days?: number }) =>
      request(`/api/v1/intelligence/unified${params ? `?${new URLSearchParams(params as any)}` : ''}`),
  },

  // Marketing Attribution
  attribution: {
    getSpend: (params?: { business_id?: string }) =>
      request(`/api/v1/marketing-attribution/spend${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    getCampaigns: (params?: { business_id?: string }) =>
      request(`/api/v1/marketing-attribution/campaigns${params ? `?${new URLSearchParams(params as any)}` : ''}`),
    getResults: (params?: { business_id?: string }) =>
      request(`/api/v1/marketing-attribution/results${params ? `?${new URLSearchParams(params as any)}` : ''}`),
  },

  // Competitors
  competitors: {
    getActivities: (params?: { business_id?: string; limit?: number }) =>
      request(`/api/v1/competitors/activities${params ? `?${new URLSearchParams(params as any)}` : ''}`),
  },
};

export { ApiError };
export default trendsenseApi;
