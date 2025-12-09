# Frontend Structure - Dashboard Architecture

## File Structure

```
app/
├── page.tsx                                    # Landing page with URL input
├── layout.tsx                                  # Root layout
├── dashboard/
│   └── [businessId]/
│       ├── layout.tsx                          # Dashboard layout with sidebar
│       ├── page.tsx                            # Business Profile (home)
│       ├── products/
│       │   └── page.tsx                        # Products & Services
│       ├── recommendations/
│       │   └── page.tsx                        # AI Recommendations
│       ├── audiences/
│       │   └── page.tsx                        # Audience Management
│       └── campaigns/
│           └── page.tsx                        # Campaign Management

components/
├── ui/                                         # shadcn/ui components
├── debug-panel.tsx                             # Debug panel for API responses
└── loading-spinner.tsx                         # Reusable loading component

lib/
├── api-client.ts                               # API client functions
├── types.ts                                    # TypeScript type definitions
└── url-parser.ts                               # URL normalization utility
```

## Page Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│                     Landing Page (/)                         │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Enter Business URL                                 │    │
│  │  [https://example.com]  [Analyze →]                │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Features: Automated Extraction | Smart Recommendations     │
└─────────────────────────────────────────────────────────────┘
                            ↓
                    (Redirects to)
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              Dashboard (/dashboard/[businessId])             │
│                                                              │
│  ┌──────────┐  ┌──────────────────────────────────────┐   │
│  │ SIDEBAR  │  │         MAIN CONTENT AREA            │   │
│  │          │  │                                       │   │
│  │ Logo     │  │  ┌─────────────────────────────┐    │   │
│  │ Business │  │  │  Business Profile           │    │   │
│  │ Name     │  │  │  - Info & Description       │    │   │
│  │          │  │  │  - Contact Details          │    │   │
│  │ ───────  │  │  │  - Entity Stats             │    │   │
│  │          │  │  │  - Value Propositions       │    │   │
│  │ • Home   │  │  └─────────────────────────────┘    │   │
│  │ • Products│ │                                       │   │
│  │ • Recs   │  │  OR                                  │   │
│  │ • Audiences│ │                                      │   │
│  │ • Campaigns│ │  ┌─────────────────────────────┐   │   │
│  │          │  │  │  Products & Services        │    │   │
│  │ ───────  │  │  │  [Products] [Services]      │    │   │
│  │          │  │  │  Grid of product cards      │    │   │
│  │ Back     │  │  └─────────────────────────────┘    │   │
│  └──────────┘  └──────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Component Breakdown

### 1. Landing Page (`app/page.tsx`)
**Purpose**: Entry point for business onboarding

**Features**:
- Hero section with branding
- URL input field
- Submit button with loading state
- Error handling
- Feature showcase cards

**Flow**:
```
User enters URL → Normalize URL → Call ingest API → Get business ID → Redirect to dashboard
```

### 2. Dashboard Layout (`app/dashboard/[businessId]/layout.tsx`)
**Purpose**: Persistent layout for all dashboard pages

**Features**:
- Sidebar navigation
- Business name and industry display
- Scraping status badge (if active)
- Navigation menu with icons
- Back to home button

**State Management**:
- Loads business data on mount
- Polls scraping job if active
- Updates sidebar badge with status
- Provides business context to child pages

### 3. Business Profile (`app/dashboard/[businessId]/page.tsx`)
**Purpose**: Main dashboard home page

**Sections**:
- Business header with name and badges
- Scraping progress alert (if processing)
- Business information card
- Entity statistics (products, services, value props)
- Value propositions list

**Real-time Updates**:
- Shows scraping progress bar
- Displays completed/total pages
- Auto-refreshes on completion

### 4. Products & Services (`app/dashboard/[businessId]/products/page.tsx`)
**Purpose**: Display extracted products and services

**Features**:
- Tabbed interface (Products | Services)
- Product cards with images
- Price and currency display
- Description with line clamping
- Source URL links
- Graceful image error handling

**Layout**:
- Products: 3-column grid
- Services: 2-column grid
- Responsive design

### 5. Recommendations (`app/dashboard/[businessId]/recommendations/page.tsx`)
**Purpose**: Show AI-generated recommendations

**Sections**:
- Industry benchmarks grid
- Strategic recommendations list
- Priority badges (high/medium/low)
- Debug panel for raw API response
- Refresh button

**Data Display**:
- Benchmarks: 3-column grid with metrics
- Recommendations: Stacked cards with priority
- Empty state with generate button

### 6. Audiences (`app/dashboard/[businessId]/audiences/page.tsx`)
**Purpose**: Create and manage Meta Ads audiences

**Features**:
- Create seed audience form
- JSON input for customer data
- Sample data button
- Privacy notice (SHA-256 hashing)
- Audience cards display

**Workflow**:
```
Click Create → Enter JSON data → Submit → Create seed audience → Display in list
```

### 7. Campaigns (`app/dashboard/[businessId]/campaigns/page.tsx`)
**Purpose**: Campaign management (placeholder)

**Current State**:
- Empty state with call-to-action
- Ready for future implementation

## State Management

### Loading States
```typescript
// Component level
const [loading, setLoading] = useState(true);
const [refreshing, setRefreshing] = useState(false);
const [creating, setCreating] = useState(false);

// Usage
if (loading) return <LoadingSpinner />;
```

### Error Handling
```typescript
const [error, setError] = useState<string | null>(null);

try {
  // API call
} catch (err) {
  setError(err instanceof Error ? err.message : "An error occurred");
}
```

### Polling Pattern
```typescript
const pollScrapeJob = async (jobId: string) => {
  const maxAttempts = 60; // 5 minutes
  let attempts = 0;

  while (attempts < maxAttempts) {
    const response = await apiClient.getScrapeStatus(jobId);
    
    if (response.job.status === "completed" || response.job.status === "failed") {
      // Reload business data
      loadBusiness();
      return;
    }

    await new Promise(resolve => setTimeout(resolve, 5000));
    attempts++;
  }
};
```

## Styling Approach

### Tailwind Classes
- Layout: `flex`, `grid`, `space-y-*`, `gap-*`
- Responsive: `md:`, `lg:` breakpoints
- Colors: `text-primary`, `bg-muted`, `border-*`
- States: `hover:`, `disabled:`, `focus-visible:`

### Component Library
- shadcn/ui components
- Consistent design system
- Accessible by default
- Customizable with Tailwind

## Navigation

### Sidebar Links
```typescript
const navItems = [
  { href: `/dashboard/${businessId}`, label: "Business Profile", icon: Home },
  { href: `/dashboard/${businessId}/products`, label: "Products & Services", icon: Package },
  { href: `/dashboard/${businessId}/recommendations`, label: "Recommendations", icon: Sparkles },
  { href: `/dashboard/${businessId}/audiences`, label: "Audiences", icon: Users },
  { href: `/dashboard/${businessId}/campaigns`, label: "Campaigns", icon: Target },
];
```

### Active State
```typescript
const isActive = pathname === item.href;
// Apply different styles based on isActive
```

## Data Flow

```
┌──────────────┐
│  User Input  │
│   (URL)      │
└──────┬───────┘
       │
       ↓
┌──────────────────┐
│  API Client      │
│  ingestBusiness()│
└──────┬───────────┘
       │
       ↓
┌──────────────────┐
│  Backend API     │
│  /onboarding/    │
│  ingest          │
└──────┬───────────┘
       │
       ↓
┌──────────────────┐
│  Response        │
│  business_id     │
│  job_id (if new) │
└──────┬───────────┘
       │
       ↓
┌──────────────────┐
│  Router Push     │
│  /dashboard/[id] │
└──────┬───────────┘
       │
       ↓
┌──────────────────┐
│  Dashboard       │
│  Layout Loads    │
└──────┬───────────┘
       │
       ↓
┌──────────────────┐
│  Poll Status     │
│  (if processing) │
└──────┬───────────┘
       │
       ↓
┌──────────────────┐
│  Display Data    │
│  in Pages        │
└──────────────────┘
```

## Key Improvements

### Before (Sequential Flow)
- Single page with steps
- Manual progression
- All-or-nothing approach
- Limited navigation
- Customer data in main flow

### After (Dashboard)
- Multi-page dashboard
- Free navigation
- Independent sections
- Persistent sidebar
- Dedicated pages for each feature
- Real-time status updates
- Better organization
- Scalable architecture

## Performance Considerations

### Code Splitting
- Each page is a separate route
- Next.js automatically code-splits
- Faster initial load

### Data Fetching
- Client-side fetching with loading states
- Polling only when necessary
- Cached business data in layout

### Image Optimization
- Lazy loading for product images
- Error handling for missing images
- Responsive image sizing

## Accessibility

### Keyboard Navigation
- All interactive elements focusable
- Proper tab order
- Focus visible states

### Screen Readers
- Semantic HTML
- ARIA labels where needed
- Loading announcements

### Color Contrast
- WCAG AA compliant
- Muted colors for secondary text
- Clear visual hierarchy
