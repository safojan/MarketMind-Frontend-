# Signals Page Guide

## Overview

The Signals Harvesting page is now fully functional and integrated with your business data. It allows you to view, analyze, and manually add market signals.

## Features

### 1. Overview Tab

**What You See:**
- **Total Signals**: Count of all signals for your business
- **Active Sources**: Number of different data sources
- **Average Strength**: Mean signal strength across all signals
- **Source Breakdown**: Signals grouped by source (internal, google_trends, etc.)
- **Latest Signals**: List of recent signals with full details

**Signal Details Include:**
- Source (internal, google_trends, social_media, etc.)
- Signal Type (business_metric, search_volume, etc.)
- Keywords (topic keywords)
- Strength score
- Confidence score
- Volume/metric
- Geographic scope
- Timestamp

### 2. Add Signal Tab

**Manually Add Signals:**
- Choose source (internal, google_trends, social_media, etc.)
- Select signal type (business_metric, search_volume, etc.)
- Enter keywords (comma-separated, max 100 chars each)
- Set volume/metric value
- Set confidence score (0-1)
- Choose geographic scope

**Use Cases:**
- Add competitor intelligence
- Record market observations
- Input external research data
- Track custom metrics

## How It Works

### After Syncing Your Business Data

1. **Visit**: `/dashboard/43/trendsense/signals`
2. **View Statistics**: See total signals, sources, and average strength
3. **Browse Signals**: Scroll through all signals generated from your business
4. **Analyze Patterns**: Look for common keywords and strong signals

### Signal Sources

Your synced business data creates **internal** signals:
- Industry signal (1)
- Product signals (1 per product)
- Service signals (1 per service)
- Value proposition signals (1 per value prop)

**Example**: 10 products + 5 services + 3 value props = **19 internal signals**

### Adding Manual Signals

Click "Add Signal" tab to manually add market intelligence:

**Example 1: Competitor Activity**
```
Source: competitor
Type: competitor_activity
Keywords: competitor-launch, new-feature, pricing-change
Volume: 1000
Confidence: 0.8
Scope: country
```

**Example 2: Market Trend**
```
Source: google_trends
Type: search_volume
Keywords: sustainable-fashion, eco-friendly, organic
Volume: 5000
Confidence: 0.9
Scope: global
```

**Example 3: Social Media Buzz**
```
Source: social_media
Type: social_mention
Keywords: viral-product, trending, popular
Volume: 10000
Confidence: 0.75
Scope: global
```

## Signal Strength Explained

**Signal Strength** is calculated based on:
- Base volume/metric
- Confidence score
- Source weight (internal=0.8, google_trends=1.0, etc.)
- Type multiplier
- Recency factor

**Interpretation:**
- **0.8-1.0**: Very strong signal
- **0.6-0.8**: Strong signal
- **0.4-0.6**: Moderate signal
- **0.2-0.4**: Weak signal
- **0.0-0.2**: Very weak signal

## Workflow

### 1. Initial Setup
```
Sync Business Data → Generates Internal Signals → View in Signals Page
```

### 2. Regular Updates
```
Add Manual Signals → Monitor Trends → Trigger Analysis → View Opportunities
```

### 3. Analysis Cycle
```
Signals → Clustering → Trends → Forecasting → Opportunities → Actions
```

## Best Practices

### 1. Keyword Quality
✅ **Good**: "sustainable fashion", "eco-friendly clothing", "organic cotton"
❌ **Bad**: "stuff", "things", "product"

### 2. Confidence Scores
- **0.9-1.0**: Verified data, official sources
- **0.7-0.9**: Reliable data, trusted sources
- **0.5-0.7**: Moderate confidence, needs validation
- **0.3-0.5**: Low confidence, preliminary data

### 3. Volume/Metrics
- Use consistent units
- Reflect actual market size/activity
- Higher = more significant

### 4. Geographic Scope
- **Global**: Worldwide trends
- **Country**: National trends
- **Region**: State/province level
- **City**: Local trends
- **Local**: Neighborhood level

## Integration with Other Pages

### Signals → Trends
- Signals are clustered into trends
- Related signals grouped together
- Momentum calculated from signal strength

### Signals → Forecasting
- Historical signals used for predictions
- Signal patterns analyzed
- Future values forecasted

### Signals → Opportunities
- High-strength signals flagged
- Emerging patterns identified
- Opportunities scored and ranked

## API Endpoints Used

```typescript
// Get signal statistics
GET /api/v1/signals/statistics?business_id=043

// List signals
GET /api/v1/signals?business_id=043&limit=20

// Add new signal
POST /api/v1/signals/ingest
{
  business_id: "043",
  source: "internal",
  signal_type: "business_metric",
  topic_keywords: ["keyword1", "keyword2"],
  raw_volume: 100,
  confidence_score: 0.85,
  geographic_scope: "global",
  timestamp: "2025-12-09T..."
}
```

## Troubleshooting

### No Signals Showing
**Cause**: No data synced yet
**Solution**: Go to Sync page and sync your business data

### Can't Add Signal
**Cause**: Validation errors
**Solution**: 
- Ensure keywords are < 100 chars each
- Confidence must be 0-1
- Volume must be a number

### Low Signal Strength
**Cause**: Low confidence or volume
**Solution**: 
- Increase confidence if data is reliable
- Adjust volume to reflect actual market size

## Examples

### E-commerce Business
After syncing 10 products:
- 10 product signals created
- Keywords: product names + descriptions
- Source: internal
- Type: business_metric

### SaaS Business
After syncing 5 services:
- 5 service signals created
- Keywords: service names + features
- Source: internal
- Type: business_metric

### Adding Competitor Signal
```
Source: competitor
Type: competitor_activity
Keywords: competitor-name, new-feature, ai-powered
Volume: 1000
Confidence: 0.8
Result: Signal added, visible in overview
```

## Next Steps

1. **Sync Your Data**: Go to Sync page first
2. **View Signals**: Check Overview tab
3. **Add Manual Signals**: Use Add Signal tab for external intelligence
4. **Trigger Analysis**: Go to Sync page and click "Trigger Analysis"
5. **View Results**: Check Trends, Forecasting, and Opportunities pages

---

**Ready to use?** Visit `/dashboard/43/trendsense/signals` to get started!
