# Frontend Setup Guide

This Next.js frontend connects to your Express backend API for the Marketing Campaign platform.

## Prerequisites

1. **Backend API running** on `http://localhost:5500`
2. Node.js 18+ installed
3. pnpm (or npm/yarn)

## Quick Start

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment

The `.env` file should already have:

```env
NEXT_PUBLIC_API_URL=http://localhost:5500/api
```

### 3. Start Backend API

Make sure your Express backend is running first:

```bash
# In your backend directory
npm start
# Should show: ✅ API Endpoints: http://localhost:5500
```

### 4. Start Frontend

```bash
pnpm dev
```

The app will run on `http://localhost:3000`

## Testing the Connection

### Option 1: API Test Page

Visit `http://localhost:3000/api-test` to test the API connection.

This page will:
- Check if the backend is reachable
- Verify the health endpoint
- Test fetching businesses

### Option 2: Main Demo Page

Visit `http://localhost:3000` and enter a business URL to test the full flow:

1. **Business Ingestion** - Scrapes website data
2. **Entity Extraction** - Extracts products, services, pricing
3. **Benchmarking** - Generates campaign recommendations
4. **Audience Creation** - Creates Meta Ads audiences

## API Endpoints Used

The frontend calls these backend endpoints:

### Onboarding
- `POST /api/onboarding/ingest` - Ingest business from URL
- `GET /api/onboarding/crawl/status/:jobId` - Check scraping status
- `GET /api/onboarding/businesses/:id` - Get business details

### Recommendations
- `GET /api/recommend/:businessId` - Get campaign recommendations

### Audiences
- `POST /api/audiences/build-seeds` - Create seed audience
- `GET /api/audiences/lookalikes/:seedId` - Create lookalike audience

## Troubleshooting

### "Failed to fetch" Error

**Problem:** Frontend can't connect to backend

**Solutions:**
1. Verify backend is running: `curl http://localhost:5500/health`
2. Check CORS is enabled in backend (it should be with `app.use(cors())`)
3. Verify `.env` has correct API URL
4. Check browser console for detailed errors

### "404 Not Found" Error

**Problem:** API endpoint doesn't exist

**Solutions:**
1. Verify backend routes match frontend calls
2. Check backend console for available endpoints
3. Visit `http://localhost:5500/api/docs` for API documentation

### Business Data Not Showing

**Problem:** Data fetched but not displayed

**Solutions:**
1. Check browser console for errors
2. Verify API response structure matches TypeScript types in `lib/types.ts`
3. Check if backend returns `success: true` in responses

### Scraping Takes Too Long

**Problem:** Background job never completes

**Solutions:**
1. Check backend logs for scraping errors
2. Verify LLM/AI service is configured correctly
3. Try a simpler website URL first
4. Check job status: `GET /api/onboarding/crawl/status/:jobId`

## Development Tips

### Hot Reload

The frontend uses Next.js hot reload - changes to files will automatically refresh the browser.

### API Client

All API calls go through `lib/api-client.ts`. To add new endpoints:

```typescript
export const apiClient = {
  // Add your new endpoint
  myNewEndpoint: (id: number) =>
    fetchApi<MyResponseType>(`/my-endpoint/${id}`),
}
```

### Type Safety

TypeScript types are defined in `lib/types.ts`. Update them to match your backend responses:

```typescript
export interface MyNewType {
  id: number;
  name: string;
}
```

### Error Handling

The frontend gracefully handles API errors:
- Failed recommendations won't stop the flow
- Failed audience creation shows a warning but continues
- Network errors show user-friendly messages

## Project Structure

```
app/
├── page.tsx              # Main demo page
├── api-test/
│   └── page.tsx         # API connection test page
lib/
├── api-client.ts        # API client with all endpoints
├── types.ts             # TypeScript type definitions
├── url-parser.ts        # URL normalization utility
└── utils.ts             # Utility functions
components/
├── ui/                  # shadcn/ui components
└── theme-provider.tsx   # Theme configuration
```

## Next Steps

1. Test the connection: `http://localhost:3000/api-test`
2. Try the demo: `http://localhost:3000`
3. Check backend API docs: `http://localhost:5500/api/docs`
4. Monitor backend logs for errors
5. Use browser DevTools Network tab to debug API calls

## Support

If you encounter issues:

1. Check both frontend and backend console logs
2. Verify all environment variables are set
3. Test API endpoints directly with curl or Postman
4. Check the backend Swagger docs for correct request/response formats
