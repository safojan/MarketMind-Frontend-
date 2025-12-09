# Dashboard Update - New Flow

## Overview
The frontend has been completely restructured from a sequential flow to a dashboard-based architecture with sidebar navigation.

## New Flow

### 1. Landing Page (`/`)
- Simple URL input form
- User enters business website URL
- System calls `/api/onboarding/ingest` endpoint
- Automatically redirects to dashboard once business is created/found

### 2. Dashboard (`/dashboard/[businessId]`)
- Sidebar navigation with multiple pages
- Real-time scraping status monitoring
- Persistent layout across all dashboard pages

## Dashboard Pages

### Business Profile (`/dashboard/[businessId]`)
- **Home page** of the dashboard
- Displays complete business information
- Shows products, services, and value propositions count
- Real-time scraping progress indicator
- Business contact details and location

### Products & Services (`/dashboard/[businessId]/products`)
- Tabbed interface for Products and Services
- Grid layout with product cards
- Shows product images (from metadata.imageUrl)
- Displays prices, descriptions, and source URLs
- Handles missing images gracefully

### Recommendations (`/dashboard/[businessId]/recommendations`)
- AI-generated campaign recommendations
- Industry benchmarks display
- Priority-based recommendation cards
- Debug panel for raw API response
- Refresh button to regenerate recommendations

### Audiences (`/dashboard/[businessId]/audiences`)
- Create seed audiences with customer data
- JSON input for customer data
- Sample data option for testing
- Lists all created audiences
- Shows audience size, platform, and status

### Campaigns (`/dashboard/[businessId]/campaigns`)
- Campaign management page (placeholder)
- Ready for future campaign creation features

## Key Features

### Loading States
- **Initial Load**: Skeleton loaders in sidebar and content
- **Scraping Status**: Real-time progress bar with percentage
- **Page Transitions**: Loading spinners during data fetch
- **Refresh Actions**: Button disabled state with spinner

### Scraping Job Monitoring
- Polls `/api/onboarding/crawl/status/{jobId}` every 5 seconds
- Shows progress in sidebar badge
- Displays progress bar on business profile page
- Auto-refreshes business data when scraping completes

### Data Structure Updates

#### Updated Types (`lib/types.ts`)
```typescript
// Enhanced Product type with metadata
interface Product {
  name: string
  description?: string
  price?: string | number
  currency?: string
  metadata?: {
    imageUrl?: string
    [key: string]: any
  }
  confidence_score?: string
  created_at?: string
}

// Similar updates for Service and ValueProposition
```

#### Business Response Structure
Matches your backend response:
```json
{
  "success": true,
  "business": {
    "business_id": 43,
    "name": "Computer Zone Pakistan",
    "entities": {
      "products": [...],
      "services": [...],
      "value_propositions": [...]
    },
    "recent_crawls": [{
      "job_id": "...",
      "status": "processing",
      "progress": 6,
      "completed_urls": 47,
      "total_urls": 1
    }]
  }
}
```

## API Integration

### Endpoints Used
1. `POST /api/onboarding/ingest` - Create/find business
2. `GET /api/onboarding/businesses/{id}` - Get business details
3. `GET /api/onboarding/crawl/status/{jobId}` - Poll scraping status
4. `GET /api/recommend/{businessId}` - Get recommendations
5. `POST /api/audiences/build-seeds` - Create seed audience

### Polling Logic
```typescript
// Polls every 5 seconds for up to 5 minutes
const pollScrapeJob = async (jobId: string) => {
  const maxAttempts = 60;
  let attempts = 0;
  
  while (attempts < maxAttempts) {
    const response = await apiClient.getScrapeStatus(jobId);
    if (job.status === "completed" || job.status === "failed") {
      break;
    }
    await new Promise(resolve => setTimeout(resolve, 5000));
    attempts++;
  }
};
```

## User Experience

### Navigation Flow
1. User lands on home page
2. Enters business URL
3. System processes URL (shows loading state)
4. Redirects to `/dashboard/{businessId}`
5. Dashboard loads with sidebar navigation
6. User can navigate between different sections
7. Scraping continues in background (if new business)
8. Progress shown in sidebar and business profile

### Visual Feedback
- **Processing**: Animated spinner with descriptive text
- **Progress**: Progress bar with percentage and page count
- **Success**: Data appears in respective sections
- **Error**: Alert messages with retry options

## Migration Notes

### Removed from Old Flow
- Sequential step-by-step wizard
- Single-page demo flow
- Manual progression between steps
- Customer data input in main flow

### New Approach
- Direct navigation to any section
- Persistent sidebar navigation
- Independent page loading
- Customer data in dedicated Audiences page

## Testing

### Test the Flow
1. Start backend: `npm run dev` (backend)
2. Start frontend: `npm run dev` (frontend)
3. Visit `http://localhost:3000`
4. Enter URL: `https://www.czone.com.pk/`
5. Wait for redirect to dashboard
6. Navigate through sidebar sections
7. Check scraping progress in sidebar badge
8. View products with images
9. Generate recommendations
10. Create seed audience

### Sample URLs
- Computer Zone: `https://www.czone.com.pk/`
- Any e-commerce site
- Any business website

## Future Enhancements
- Campaign creation workflow
- Audience analytics
- Recommendation implementation tracking
- Export functionality
- Multi-business management
- Team collaboration features
