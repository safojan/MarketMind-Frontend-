# Troubleshooting Guide

## Common Issues and Solutions

### 1. "Failed to fetch" or Network Error

**Symptoms:**
- Error in browser console: `Failed to fetch`
- API calls timing out
- No data showing in the UI

**Causes & Solutions:**

#### Backend Not Running
```bash
# Check if backend is running
curl http://localhost:5500/health

# If it fails, start your backend:
cd /path/to/backend
npm start
```

#### Wrong API URL
```bash
# Check your .env file
cat .env

# Should show:
NEXT_PUBLIC_API_URL=http://localhost:5500/api

# If missing or wrong, update it and restart frontend:
pnpm dev
```

#### CORS Issues
Your backend should have CORS enabled. Check your backend code has:
```javascript
import cors from 'cors';
app.use(cors());
```

### 2. Data Not Displaying

**Symptoms:**
- API calls succeed but UI shows nothing
- Console shows data but components are empty

**Solutions:**

#### Check Response Structure
Open browser DevTools → Network tab → Click on API call → Preview

Compare the response with types in `lib/types.ts`. They must match!

Example mismatch:
```typescript
// Backend returns:
{ "data": { "business": {...} } }

// Frontend expects:
{ "success": true, "business": {...} }
```

#### Check Console for Errors
```javascript
// Look for these in browser console:
[Demo] Ingest response: {...}
[Demo] Business data: {...}
[Demo] Recommendations: {...}
```

### 3. Scraping Job Never Completes

**Symptoms:**
- Progress bar stuck at 0%
- Status stays "queued" or "processing"
- No entities extracted

**Solutions:**

#### Check Backend Logs
Look for errors in your backend terminal:
```
❌ LLM Error: ...
❌ Scraping failed: ...
```

#### Test Job Status Manually
```bash
# Get job ID from ingest response, then:
curl http://localhost:5500/api/onboarding/crawl/status/YOUR_JOB_ID
```

#### Try Simpler URL
Start with a simple website:
```
https://example.com
```

### 4. Recommendations Not Showing

**Symptoms:**
- Business data loads fine
- Benchmarks section is empty
- No recommendations displayed

**Solutions:**

#### Check Backend Endpoint
```bash
# Test recommendations endpoint directly:
curl http://localhost:5500/api/recommend/123

# Replace 123 with actual business_id
```

#### Check Response Format
The frontend expects:
```json
{
  "success": true,
  "benchmarks": [
    {
      "metric": "CTR",
      "value": "2.5%",
      "industry": "E-commerce",
      "source": "Industry Report"
    }
  ],
  "recommendations": [
    {
      "title": "Increase Ad Spend",
      "description": "...",
      "priority": "high",
      "estimated_impact": "+25% conversions"
    }
  ]
}
```

### 5. Audience Creation Fails

**Symptoms:**
- Error: "Failed to create seed audience"
- Meta Ads integration not working

**Solutions:**

#### Check Meta Credentials
Your backend needs these environment variables:
```bash
META_ACCESS_TOKEN=your_token
META_AD_ACCOUNT_ID=act_123456789
```

#### Verify Backend Meta Status
```bash
curl http://localhost:5500/health

# Look for:
"metaAds": "configured"  # Good
"metaAds": "not configured"  # Bad - add credentials
```

#### Test Audience Endpoint
```bash
curl -X POST http://localhost:5500/api/audiences/build-seeds \
  -H "Content-Type: application/json" \
  -d '{"business_id": 1, "customer_data": []}'
```

### 6. TypeScript Errors

**Symptoms:**
- Red squiggly lines in VS Code
- Build fails with type errors

**Solutions:**

#### Update Types
If backend response structure changed, update `lib/types.ts`:

```typescript
export interface Business {
  business_id: number;  // Match backend field names exactly
  name: string;
  // ... add any new fields
}
```

#### Restart TypeScript Server
In VS Code: `Cmd+Shift+P` → "TypeScript: Restart TS Server"

### 7. Environment Variables Not Loading

**Symptoms:**
- API_URL is undefined
- Console shows: "NEXT_PUBLIC_API_URL is not set"

**Solutions:**

#### Check .env File
```bash
# File must be named exactly .env (not .env.local for NEXT_PUBLIC_ vars)
cat .env

# Should contain:
NEXT_PUBLIC_API_URL=http://localhost:5500/api
```

#### Restart Dev Server
Environment variables are loaded at build time:
```bash
# Stop the dev server (Ctrl+C)
# Start it again:
pnpm dev
```

#### Hard Refresh Browser
After restarting dev server:
- Chrome/Edge: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
- Firefox: `Cmd+Shift+R` (Mac) or `Ctrl+F5` (Windows)

## Debugging Tools

### 1. API Test Page
Visit `http://localhost:3000/api-test` to test connection

### 2. Browser DevTools
- **Console**: See error messages and logs
- **Network**: Inspect API calls and responses
- **Application**: Check environment variables

### 3. Backend API Docs
Visit `http://localhost:5500/api/docs` for interactive API documentation

### 4. Check Backend Health
```bash
curl http://localhost:5500/health | jq '.'
```

### 5. Test Specific Endpoints
```bash
# List businesses
curl http://localhost:5500/api/onboarding/businesses

# Get specific business
curl http://localhost:5500/api/onboarding/businesses/1

# Test recommendations
curl http://localhost:5500/api/recommend/1
```

## Still Having Issues?

### Collect Debug Information

1. **Frontend Console Logs**
   - Open DevTools → Console
   - Copy all `[Demo]` prefixed logs

2. **Network Tab**
   - Open DevTools → Network
   - Filter by "Fetch/XHR"
   - Check failed requests (red)
   - Copy request/response details

3. **Backend Logs**
   - Copy terminal output from backend
   - Look for error messages

4. **Environment**
   ```bash
   # Check versions
   node --version
   pnpm --version
   
   # Check .env
   cat .env
   
   # Check backend is running
   curl http://localhost:5500/health
   ```

### Quick Reset

If everything is broken, try a fresh start:

```bash
# 1. Stop both servers (Ctrl+C)

# 2. Clear Next.js cache
rm -rf .next

# 3. Reinstall dependencies (optional)
rm -rf node_modules
pnpm install

# 4. Start backend first
cd /path/to/backend
npm start

# 5. Start frontend
cd /path/to/frontend
pnpm dev

# 6. Hard refresh browser
# Chrome: Cmd+Shift+R
```

## Getting Help

When asking for help, provide:

1. Error message (exact text)
2. Browser console logs
3. Network tab screenshot
4. Backend terminal output
5. Your .env file (without sensitive data)
6. Steps to reproduce the issue

Example:
```
Issue: Business data not loading

Error: "Failed to fetch business data"

Console logs:
[Demo] Ingest response: {success: true, business_id: 123}
[Demo] Business data: Error: 404 Not Found

Network tab: GET /api/onboarding/businesses/123 → 404

Backend logs: No errors, endpoint exists

.env: NEXT_PUBLIC_API_URL=http://localhost:5500/api

Steps:
1. Enter URL: example.com
2. Click "Start Demo"
3. Ingest succeeds
4. Business fetch fails with 404
```
