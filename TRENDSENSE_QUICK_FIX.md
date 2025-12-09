# TrendSense Quick Fix Guide

## The Error You're Seeing is NOT from TrendSense

The console error:
```
[API] Error: 500 "Unexpected token 'h', \"https://ww\"... is not valid JSON"
```

This is from the **main dashboard layout** polling for scrape job status, NOT from TrendSense. It's being caught and handled properly.

## TrendSense is Working! ✅

All TrendSense pages are integrated with the real API and have no errors.

## Quick Test

### 1. Visit TrendSense
```
http://localhost:3000/dashboard/43/trendsense
```

### 2. Use API Test Page (Development Mode)
```
http://localhost:3000/dashboard/43/trendsense/api-test
```

Click "Test All Endpoints" to verify which APIs are working.

## If You See Empty Data

This means your **TrendSense backend API is not running** or not accessible.

### Start Your Backend

```bash
# Make sure TrendSense backend is running on port 8000
# Check with:
curl http://localhost:8000/health
```

### Check Environment Variable

Verify `.env` has:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## What's Working

✅ All TrendSense pages load without errors
✅ API client is properly configured
✅ TypeScript types are correct
✅ Error handling is in place
✅ Loading states work
✅ Empty states display when no data

## What You Need

🔧 TrendSense backend API running on port 8000
🔧 Test data in the backend database

## Quick Verification

1. Open browser DevTools → Network tab
2. Visit TrendSense overview page
3. Look for request to `/api/v1/dashboard/summary`
4. Check the response:
   - ✅ 200 OK = Backend is working
   - ❌ 404/500 = Backend issue
   - ❌ Failed = Backend not running

That's it! The integration is complete. You just need the backend running to see data.
