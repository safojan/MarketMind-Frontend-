# Testing Recommendations Endpoint

## Overview

The frontend now displays **ALL data** returned from your backend's `/api/recommend/:businessId` endpoint.

## What's New

### 1. Enhanced Data Extraction
The frontend now looks for data in multiple possible locations:
- `response.benchmarks`
- `response.industry_benchmarks`
- `response.data.benchmarks`
- `response.recommendations`
- `response.strategic_recommendations`
- `response.campaign_recommendations`
- `response.data.recommendations`

### 2. Debug Panel
A collapsible debug panel shows the **raw JSON response** from your backend, making it easy to see exactly what data is being returned.

### 3. Flexible Display
The UI now displays:
- All standard fields (metric, value, source, etc.)
- Any additional fields your backend returns
- Proper fallbacks for missing data
- Clear messages when no data is available

## How to Test

### Step 1: Start Your Backend
```bash
cd /path/to/backend
npm start
```

### Step 2: Start Frontend
```bash
pnpm dev
```

### Step 3: Run the Demo
1. Visit `http://localhost:3000`
2. Enter a business URL (e.g., `example.com`)
3. Wait for the flow to complete
4. Look at the "Campaign Goals & Benchmarks" section

### Step 4: Check the Debug Panel
Click "Show Raw Data" in the orange debug panel to see the exact JSON your backend returned.

### Step 5: Check Browser Console
Open DevTools (F12) and look for these logs:
```
[Demo] ========================================
[Demo] FULL RECOMMENDATIONS RESPONSE:
[Demo] ========================================
{
  "success": true,
  "benchmarks": [...],
  "recommendations": [...]
}
[Demo] ========================================
[Demo] Extracted Benchmarks: [...]
[Demo] Extracted Recommendations: [...]
```

## Testing Your Backend Directly

### Test with curl
```bash
# Replace 123 with an actual business_id from your database
curl http://localhost:5500/api/recommend/123 | jq '.'
```

### Expected Response Format

Your backend should return something like:

```json
{
  "success": true,
  "benchmarks": [
    {
      "metric": "Click-Through Rate",
      "value": "2.5%",
      "industry": "E-commerce",
      "source": "Industry Report 2024",
      "channel": "Google Ads"
    },
    {
      "metric": "Conversion Rate",
      "value": "3.2%",
      "industry": "E-commerce",
      "source": "Meta Ads Benchmark"
    }
  ],
  "recommendations": [
    {
      "title": "Increase Ad Budget",
      "description": "Based on industry benchmarks, increasing your ad budget by 20% could improve reach.",
      "priority": "high",
      "estimated_impact": "+25% conversions",
      "category": "Budget Optimization"
    },
    {
      "title": "Optimize Landing Pages",
      "description": "Your conversion rate is below industry average. Focus on landing page optimization.",
      "priority": "medium",
      "estimated_impact": "+15% conversion rate"
    }
  ]
}
```

## What the Frontend Displays

### Benchmarks Section
For each benchmark, the UI shows:
- **Large number**: `benchmark.value` or `benchmark.avg_value`
- **Metric name**: `benchmark.metric` or `benchmark.metric_name`
- **Source**: `benchmark.source` (if available)
- **Industry**: `benchmark.industry` (if available)
- **Channel**: `benchmark.channel` (if available)
- **Any other fields**: Displayed as small text below

### Recommendations Section
For each recommendation, the UI shows:
- **Title**: `rec.title` or `rec.recommendation` or `rec.name`
- **Priority badge**: `rec.priority` (high/medium/low)
- **Description**: `rec.description`
- **Impact**: `rec.estimated_impact`
- **Category**: `rec.category` (if available)
- **Action**: `rec.action` (if available)
- **Any other fields**: Displayed as small text below

## Troubleshooting

### No Data Showing

**Check 1: Is the endpoint being called?**
```
Browser Console → Network tab → Look for /recommend/123
```

**Check 2: What did the backend return?**
```
Click "Show Raw Data" in the debug panel
```

**Check 3: Is the response structure correct?**
```
Backend should return: { "success": true, "benchmarks": [...], "recommendations": [...] }
```

### Empty Arrays

If you see "No benchmark data available" or "No recommendations available":

1. **Check backend logs** - Did the scraping complete?
2. **Check database** - Is there data for this business?
3. **Test endpoint directly**:
   ```bash
   curl http://localhost:5500/api/recommend/123
   ```

### Wrong Data Structure

If your backend returns data in a different format:

**Example: Data nested under "data" key**
```json
{
  "success": true,
  "data": {
    "benchmarks": [...],
    "recommendations": [...]
  }
}
```

The frontend already handles this! It checks:
- `response.benchmarks`
- `response.data.benchmarks`

**Example: Different field names**
```json
{
  "success": true,
  "industry_benchmarks": [...],
  "strategic_recommendations": [...]
}
```

The frontend already handles this too! It checks multiple field names.

### Custom Fields Not Showing

If your backend returns custom fields:
```json
{
  "metric": "CTR",
  "value": "2.5%",
  "custom_field": "Custom Value",
  "another_field": "Another Value"
}
```

These will automatically appear as small text below the main content!

## Backend Implementation Tips

### Minimum Required Fields

**For Benchmarks:**
```javascript
{
  metric: "Click-Through Rate",  // or metric_name
  value: "2.5%"                   // or avg_value
}
```

**For Recommendations:**
```javascript
{
  title: "Increase Budget"  // or recommendation or name
}
```

All other fields are optional but will be displayed if present.

### Recommended Fields

**For Benchmarks:**
```javascript
{
  metric: "Click-Through Rate",
  value: "2.5%",
  industry: "E-commerce",
  source: "Industry Report 2024",
  channel: "Google Ads"
}
```

**For Recommendations:**
```javascript
{
  title: "Increase Budget",
  description: "Detailed explanation...",
  priority: "high",  // high, medium, or low
  estimated_impact: "+25% conversions",
  category: "Budget Optimization"
}
```

### Example Backend Implementation

```javascript
// In your /recommend/:businessId endpoint
app.get('/api/recommend/:businessId', async (req, res) => {
  const { businessId } = req.params;
  
  // Fetch business data
  const business = await getBusiness(businessId);
  
  // Generate benchmarks (from your scraping/AI)
  const benchmarks = [
    {
      metric: "Click-Through Rate",
      value: "2.5%",
      industry: business.industry,
      source: "Industry Report 2024",
      channel: "Google Ads"
    },
    // ... more benchmarks
  ];
  
  // Generate recommendations (from your AI)
  const recommendations = [
    {
      title: "Increase Ad Budget",
      description: "Based on industry benchmarks...",
      priority: "high",
      estimated_impact: "+25% conversions"
    },
    // ... more recommendations
  ];
  
  res.json({
    success: true,
    benchmarks,
    recommendations
  });
});
```

## Debugging Checklist

- [ ] Backend is running on port 5500
- [ ] Business exists in database (check with `/api/onboarding/businesses`)
- [ ] Endpoint returns 200 status (not 404 or 500)
- [ ] Response has `success: true`
- [ ] Response has `benchmarks` array (can be empty)
- [ ] Response has `recommendations` array (can be empty)
- [ ] Browser console shows the full response
- [ ] Debug panel shows the raw JSON
- [ ] UI displays the data correctly

## Next Steps

1. **Test with real data**: Use a business that has been fully scraped
2. **Check backend logs**: Look for any errors during recommendation generation
3. **Verify data quality**: Make sure your AI/scraping is returning good data
4. **Customize display**: Modify `app/page.tsx` if you need different styling
5. **Add more fields**: The UI will automatically display any new fields you add

## Support

If data still isn't showing:

1. Share the output from the debug panel
2. Share the browser console logs (the full JSON response)
3. Share your backend's response from curl
4. Check TROUBLESHOOTING.md for more help
