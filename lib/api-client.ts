import type { IngestResponse, ScrapeJob, Business, RecommendationsResponse, Audience } from "./types" // Assuming these types are declared in a separate file

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5500/api"

if (!API_BASE_URL) {
  console.warn("[v0] NEXT_PUBLIC_API_URL is not set, using default: http://localhost:5500/api")
}

// Generic fetch wrapper with error handling
async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`
  console.log("[API] Request:", url, options?.method || "GET")

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const errorText = await response.text()
    console.error("[API] Error:", response.status, errorText)
    throw new Error(`API error (${response.status}): ${response.statusText}`)
  }

  const data = await response.json()
  console.log("[API] Response from", endpoint, ":", data)
  console.log("[API] Response keys:", Object.keys(data))
  return data
}

export const businessApi = {
  getAll: () => fetchApi("/businesses", { method: "GET" }),
  getById: (id: string) => fetchApi(`/businesses/${id}`, { method: "GET" }),
  create: (data: any) => fetchApi("/businesses", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchApi(`/businesses/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
}

export const campaignApi = {
  getAll: (businessId?: string) =>
    fetchApi(`/campaigns${businessId ? `?businessId=${businessId}` : ""}`, { method: "GET" }),
  getById: (id: string) => fetchApi(`/campaigns/${id}`, { method: "GET" }),
  create: (data: any) => fetchApi("/campaigns", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchApi(`/campaigns/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
}

export const audienceApi = {
  getAll: (businessId?: string) =>
    fetchApi(`/audiences${businessId ? `?businessId=${businessId}` : ""}`, { method: "GET" }),
  getById: (id: string) => fetchApi(`/audiences/${id}`, { method: "GET" }),
  create: (data: any) => fetchApi("/audiences", { method: "POST", body: JSON.stringify(data) }),
}

// Main API client for the demo flow
export const apiClient = {
  // Step 1: Ingest business from URL (starts background scraping)
  ingestBusiness: (url: string) =>
    fetchApi<IngestResponse>("/onboarding/ingest", {
      method: "POST",
      body: JSON.stringify({ url }),
    }),

  // Poll scrape job status
  getScrapeStatus: (jobId: string) =>
    fetchApi<{ success: boolean; job: ScrapeJob }>(`/onboarding/crawl/status/${jobId}`),

  // Step 2: Get complete business profile with entities
  getBusiness: (businessId: number) =>
    fetchApi<{ success: boolean; business: Business }>(`/onboarding/businesses/${businessId}`),

  // Step 3: Generate campaign recommendations and benchmarks
  getRecommendations: (businessId: number, channel?: string) =>
    fetchApi<RecommendationsResponse>(
      `/recommend/${businessId}${channel ? `?channel=${encodeURIComponent(channel)}` : ""}`,
    ),

  // Step 4: Create seed audience
  createSeedAudience: (businessId: number, customerData?: any[]) =>
    fetchApi<{ success: boolean; audience: Audience }>("/audiences/build-seeds", {
      method: "POST",
      body: JSON.stringify({
        business_id: businessId,
        customer_data: customerData || [],
      }),
    }),

  // Step 5: Create lookalike audience
  createLookalikeAudience: (seedId: string, country = "PK", ratio = 0.01) =>
    fetchApi<{ success: boolean; audience: Audience }>(
      `/audiences/lookalikes/${seedId}?country=${country}&ratio=${ratio}`,
      { method: "GET" }
    ),

  // Get audiences by business ID
  getAudiencesByBusiness: (businessId: number) =>
    fetchApi<{ success: boolean; audiences: Audience[] }>(
      `/audiences?business_id=${businessId}`,
      { method: "GET" }
    ),
}
