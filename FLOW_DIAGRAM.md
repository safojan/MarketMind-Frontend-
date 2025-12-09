# Flow Diagram - Dashboard Architecture

## User Journey Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                    LANDING PAGE (/)                             │
│                                                                 │
│  ┌───────────────────────────────────────────────────────┐    │
│  │                                                        │    │
│  │         🌐 Marketing AI                                │    │
│  │                                                        │    │
│  │    Transform Your Business Into Marketing Intelligence │    │
│  │                                                        │    │
│  │    ┌────────────────────────────────────────────┐    │    │
│  │    │  Business Website URL                      │    │    │
│  │    │  [https://example.com]  [Analyze →]       │    │    │
│  │    └────────────────────────────────────────────┘    │    │
│  │                                                        │    │
│  │    Features:                                           │    │
│  │    • Automated Extraction                              │    │
│  │    • Smart Recommendations                             │    │
│  │    • Meta Ads Integration                              │    │
│  │                                                        │    │
│  └───────────────────────────────────────────────────────┘    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │ User enters URL
                            │ Clicks "Analyze"
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                    API PROCESSING                               │
│                                                                 │
│  1. Normalize URL                                               │
│     https://www.czone.com.pk/ → normalized                      │
│                                                                 │
│  2. Call Backend API                                            │
│     POST /api/onboarding/ingest                                 │
│     { url: "https://www.czone.com.pk/" }                        │
│                                                                 │
│  3. Backend Response                                            │
│     ┌─────────────────────────────────────┐                    │
│     │ Fresh Business (New)                │                    │
│     │ {                                   │                    │
│     │   success: true,                    │                    │
│     │   business: { business_id: 43 },    │                    │
│     │   background_job: { job_id: "..." } │                    │
│     │ }                                   │                    │
│     └─────────────────────────────────────┘                    │
│                    OR                                           │
│     ┌─────────────────────────────────────┐                    │
│     │ Cached Business (Existing)          │                    │
│     │ {                                   │                    │
│     │   success: true,                    │                    │
│     │   business_id: 43,                  │                    │
│     │   cached: true                      │                    │
│     │ }                                   │                    │
│     └─────────────────────────────────────┘                    │
│                                                                 │
│  4. Extract business_id                                         │
│     businessId = 43                                             │
│                                                                 │
│  5. Redirect to Dashboard                                       │
│     router.push(`/dashboard/43`)                                │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │ Automatic redirect
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│              DASHBOARD LAYOUT LOADS                             │
│              (/dashboard/43/layout.tsx)                         │
│                                                                 │
│  1. Load Business Data                                          │
│     GET /api/onboarding/businesses/43                           │
│                                                                 │
│  2. Check for Active Scraping Job                               │
│     if (recent_crawls[0].status === "processing")               │
│       → Start polling                                           │
│                                                                 │
│  3. Render Sidebar                                              │
│     ┌──────────────────┐                                        │
│     │ 🏢 Dashboard     │                                        │
│     │                  │                                        │
│     │ Computer Zone    │                                        │
│     │ Technology       │                                        │
│     │ [⏳ processing]  │ ← Status badge                         │
│     │                  │                                        │
│     │ ───────────────  │                                        │
│     │ • Home           │                                        │
│     │ • Products       │                                        │
│     │ • Recommendations│                                        │
│     │ • Audiences      │                                        │
│     │ • Campaigns      │                                        │
│     │ ───────────────  │                                        │
│     │ [Back to Home]   │                                        │
│     └──────────────────┘                                        │
│                                                                 │
│  4. Render Child Page (Business Profile)                        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │ Layout rendered
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│              BUSINESS PROFILE PAGE                              │
│              (/dashboard/43/page.tsx)                           │
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  Computer Zone Pakistan                    [Refresh]   │   │
│  │  Technology | E-commerce                               │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  ⏳ Extracting business data from website...           │   │
│  │  [████████░░░░░░░░░░░░] 40%                            │   │
│  │  47 of 100 pages processed                             │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  🏢 Business Information                               │   │
│  │                                                         │   │
│  │  Description: Sells computer and laptop prices...      │   │
│  │                                                         │   │
│  │  🌐 Website: czone.com.pk                              │   │
│  │  📍 Location: Karachi                                  │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                     │
│  │ Products │  │ Services │  │ Value    │                     │
│  │    40    │  │    0     │  │ Props: 4 │                     │
│  └──────────┘  └──────────┘  └──────────┘                     │
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  ✨ Value Propositions                                 │   │
│  │  • Free shipping for orders Rs. 5,000+                 │   │
│  │  • Guaranteed unmatchable prices                       │   │
│  │  • International Warranty                              │   │
│  │  • Official | Local Warranty                           │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │ User clicks "Products"
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│              PRODUCTS & SERVICES PAGE                           │
│              (/dashboard/43/products/page.tsx)                  │
│                                                                 │
│  Products & Services                                            │
│  Extracted offerings from Computer Zone Pakistan                │
│                                                                 │
│  [Products (40)] [Services (0)]                                 │
│                                                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │ [Image]     │  │ [Image]     │  │ [Image]     │            │
│  │             │  │             │  │             │            │
│  │ AMD Ryzen 5 │  │ HP Laser    │  │ Kaspersky   │            │
│  │ 3600        │  │ 108w        │  │ Small Office│            │
│  │             │  │             │  │             │            │
│  │ PKR [price] │  │ PKR [price] │  │ PKR 37,500  │            │
│  │             │  │             │  │             │            │
│  │ 6 Cores...  │  │ Monochrome  │  │ Secure your │            │
│  │             │  │ Laser...    │  │ business... │            │
│  │             │  │             │  │             │            │
│  │ View source │  │ View source │  │ View source │            │
│  └─────────────┘  └─────────────┘  └─────────────┘            │
│                                                                 │
│  [... 37 more products ...]                                     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │ User clicks "Recommendations"
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│              RECOMMENDATIONS PAGE                               │
│              (/dashboard/43/recommendations/page.tsx)           │
│                                                                 │
│  AI Recommendations                            [Refresh]        │
│  Campaign insights and industry benchmarks                      │
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  📈 Industry Benchmarks                                │   │
│  │                                                         │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐             │   │
│  │  │ CTR      │  │ CPC      │  │ Conv Rate│             │   │
│  │  │ 2.5%     │  │ $1.20    │  │ 3.2%     │             │   │
│  │  │ Industry │  │ Industry │  │ Industry │             │   │
│  │  └──────────┘  └──────────┘  └──────────┘             │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  ✨ Strategic Recommendations                          │   │
│  │                                                         │   │
│  │  ┌──────────────────────────────────────────────┐     │   │
│  │  │ Focus on Gaming Products          [HIGH]     │     │   │
│  │  │ Target gaming enthusiasts with RTX graphics  │     │   │
│  │  │ Estimated impact: +25% conversions           │     │   │
│  │  └──────────────────────────────────────────────┘     │   │
│  │                                                         │   │
│  │  ┌──────────────────────────────────────────────┐     │   │
│  │  │ Expand to Mobile Accessories      [MEDIUM]   │     │   │
│  │  │ Growing market segment in Pakistan           │     │   │
│  │  │ Estimated impact: +15% revenue               │     │   │
│  │  └──────────────────────────────────────────────┘     │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  [Show Raw Data ▼]                                              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │ User clicks "Audiences"
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│              AUDIENCES PAGE                                     │
│              (/dashboard/43/audiences/page.tsx)                 │
│                                                                 │
│  Audiences                              [Create Seed Audience]  │
│  Create and manage Meta Ads audience segments                   │
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  Create Seed Audience                                  │   │
│  │                                                         │   │
│  │  ℹ️ All customer data is hashed (SHA-256) before      │   │
│  │     being sent to Meta Ads for privacy.                │   │
│  │                                                         │   │
│  │  Customer Data (JSON Format)                           │   │
│  │  ┌──────────────────────────────────────────────┐     │   │
│  │  │ [                                             │     │   │
│  │  │   {                                           │     │   │
│  │  │     "email": "customer@example.com",          │     │   │
│  │  │     "phone": "+1234567890",                   │     │   │
│  │  │     "first_name": "John",                     │     │   │
│  │  │     "last_name": "Doe",                       │     │   │
│  │  │     "city": "New York",                       │     │   │
│  │  │     "country": "USA"                          │     │   │
│  │  │   }                                           │     │   │
│  │  │ ]                                             │     │   │
│  │  └──────────────────────────────────────────────┘     │   │
│  │                                                         │   │
│  │  [Create Seed Audience]  [Use Sample Data]             │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  After creation:                                                │
│  ┌──────────────┐  ┌──────────────┐                            │
│  │ 🎯 Seed      │  │ 👥 Lookalike │                            │
│  │ Audience     │  │ Audience     │                            │
│  │              │  │              │                            │
│  │ Size: 1,000  │  │ Size: 50,000 │                            │
│  │ Platform:    │  │ Platform:    │                            │
│  │ Meta         │  │ Meta         │                            │
│  │ Status:      │  │ Status:      │                            │
│  │ Active       │  │ Active       │                            │
│  └──────────────┘  └──────────────┘                            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Background Polling Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│              SCRAPING JOB POLLING                               │
│              (Runs in background)                               │
│                                                                 │
│  When new business is created:                                  │
│                                                                 │
│  1. Get job_id from ingest response                             │
│     job_id = "06ab7ebf-5ce6-4b8f-9973-dd24a43bfcc6"            │
│                                                                 │
│  2. Start polling loop                                          │
│     ┌─────────────────────────────────────────────┐            │
│     │ Every 5 seconds:                            │            │
│     │                                             │            │
│     │ GET /api/onboarding/crawl/status/{job_id}  │            │
│     │                                             │            │
│     │ Response:                                   │            │
│     │ {                                           │            │
│     │   job: {                                    │            │
│     │     status: "processing",                   │            │
│     │     progress: 40,                           │            │
│     │     completed_urls: 47,                     │            │
│     │     total_urls: 100                         │            │
│     │   }                                         │            │
│     │ }                                           │            │
│     │                                             │            │
│     │ Update UI:                                  │            │
│     │ - Sidebar badge: "processing"               │            │
│     │ - Progress bar: 40%                         │            │
│     │ - Page count: "47 of 100"                   │            │
│     └─────────────────────────────────────────────┘            │
│                                                                 │
│  3. Continue until:                                             │
│     - status === "completed" → Refresh business data            │
│     - status === "failed" → Show error                          │
│     - attempts >= 60 → Timeout (5 minutes)                      │
│                                                                 │
│  4. When complete:                                              │
│     - Remove sidebar badge                                      │
│     - Hide progress bar                                         │
│     - Reload business data                                      │
│     - Show all extracted entities                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## State Management Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│              COMPONENT STATE FLOW                               │
│                                                                 │
│  Landing Page:                                                  │
│  ┌──────────────────────────────────────────────┐              │
│  │ const [url, setUrl] = useState("")           │              │
│  │ const [isProcessing, setIsProcessing] = ...  │              │
│  │ const [error, setError] = useState()         │              │
│  └──────────────────────────────────────────────┘              │
│                                                                 │
│  Dashboard Layout:                                              │
│  ┌──────────────────────────────────────────────┐              │
│  │ const [business, setBusiness] = useState()   │              │
│  │ const [loading, setLoading] = useState(true) │              │
│  │ const [scrapeStatus, setScrapeStatus] = ...  │              │
│  └──────────────────────────────────────────────┘              │
│                                                                 │
│  Business Profile:                                              │
│  ┌──────────────────────────────────────────────┐              │
│  │ const [business, setBusiness] = useState()   │              │
│  │ const [loading, setLoading] = useState(true) │              │
│  │ const [refreshing, setRefreshing] = ...      │              │
│  └──────────────────────────────────────────────┘              │
│                                                                 │
│  Products Page:                                                 │
│  ┌──────────────────────────────────────────────┐              │
│  │ const [business, setBusiness] = useState()   │              │
│  │ const [loading, setLoading] = useState(true) │              │
│  └──────────────────────────────────────────────┘              │
│                                                                 │
│  Recommendations Page:                                          │
│  ┌──────────────────────────────────────────────┐              │
│  │ const [recommendations, setRecs] = ...       │              │
│  │ const [loading, setLoading] = useState(true) │              │
│  │ const [error, setError] = useState()         │              │
│  └──────────────────────────────────────────────┘              │
│                                                                 │
│  Audiences Page:                                                │
│  ┌──────────────────────────────────────────────┐              │
│  │ const [audiences, setAudiences] = ...        │              │
│  │ const [loading, setLoading] = useState(true) │              │
│  │ const [creating, setCreating] = ...          │              │
│  │ const [showForm, setShowForm] = ...          │              │
│  │ const [customerDataInput, setInput] = ...    │              │
│  └──────────────────────────────────────────────┘              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Error Handling Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│              ERROR HANDLING                                     │
│                                                                 │
│  API Call:                                                      │
│  ┌──────────────────────────────────────────────┐              │
│  │ try {                                        │              │
│  │   const response = await apiClient.method() │              │
│  │   // Success handling                       │              │
│  │ } catch (error) {                           │              │
│  │   setError(error.message)                   │              │
│  │   // Show error alert                       │              │
│  │ } finally {                                 │              │
│  │   setLoading(false)                         │              │
│  │ }                                           │              │
│  └──────────────────────────────────────────────┘              │
│                                                                 │
│  Display:                                                       │
│  ┌──────────────────────────────────────────────┐              │
│  │ {error && (                                  │              │
│  │   <Alert variant="destructive">             │              │
│  │     <AlertCircle />                         │              │
│  │     <AlertDescription>                      │              │
│  │       {error}                               │              │
│  │     </AlertDescription>                     │              │
│  │   </Alert>                                  │              │
│  │ )}                                          │              │
│  └──────────────────────────────────────────────┘              │
│                                                                 │
│  Retry:                                                         │
│  ┌──────────────────────────────────────────────┐              │
│  │ <Button onClick={retryFunction}>            │              │
│  │   <RefreshCw /> Retry                       │              │
│  │ </Button>                                   │              │
│  └──────────────────────────────────────────────┘              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

This visual flow shows the complete user journey from landing page to dashboard navigation!
