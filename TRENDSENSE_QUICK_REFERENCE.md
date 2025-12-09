# TrendSense Quick Reference Card

## 🚀 3-Step Quick Start

### 1️⃣ Go to Sync Page
```
http://localhost:3000/dashboard/43/trendsense/sync
```

### 2️⃣ Click "Sync to TrendSense"
Converts your business data into market signals

### 3️⃣ Click "Trigger Analysis"
Runs AI analysis to find trends and opportunities

## 📍 Key Pages

| Page | URL | What You See |
|------|-----|--------------|
| **Sync** | `/trendsense/sync` | Sync your business data |
| **Overview** | `/trendsense` | Dashboard summary |
| **Signals** | `/trendsense/signals` | Raw market signals |
| **Trends** | `/trendsense/trends` | Trend clusters |
| **Forecasting** | `/trendsense/forecasting` | Predictions |
| **Opportunities** | `/trendsense/opportunities` | Growth opportunities |

## 📊 What Gets Synced

From your business at `http://localhost:3000/dashboard/43`:

✅ Business name & industry
✅ All products (name, description, price)
✅ All services (name, description)
✅ Value propositions
✅ Location data

**Example**: 10 products + 5 services + 3 value props = **19 signals**

## 🎯 What You Get Back

### Trends
- Cluster name (e.g., "Sustainable E-commerce")
- Momentum score (0-100%) - How fast it's growing
- Strength score (0-100%) - How strong the trend is
- Related keywords

### Forecasts
- Predicted values
- Confidence intervals
- Trend direction (↗️ ↘️ →)

### Opportunities
- Opportunity title
- Score (0-100%) - Potential value
- Priority (Critical/High/Medium/Low)
- Description & action items

## 🔥 Score Interpretation

### Momentum
- **70-100%** 🔥 = Hot trend, act now!
- **40-69%** 📈 = Growing, monitor
- **0-39%** 📉 = Declining, pivot?

### Opportunity Score
- **80-100%** = High priority, do it!
- **60-79%** = Good potential
- **40-59%** = Consider it
- **0-39%** = Low priority

## ⚡ Quick Commands

### Check Backend Health
```bash
curl http://localhost:8000/health
```

### View Your Business
```bash
curl http://localhost:3000/api/businesses/43
```

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| No trends showing | Sync more data, wait for analysis |
| Sync fails | Check backend is running on port 8000 |
| Empty opportunities | Trigger analysis again |
| Low confidence | Add more detailed descriptions |

## 💡 Pro Tips

1. **Rich Descriptions** = Better insights
   - ❌ "Shirt"
   - ✅ "Organic cotton sustainable t-shirt"

2. **Sync Regularly**
   - Weekly for fast-moving industries
   - Monthly for stable industries

3. **Act on High Scores**
   - Opportunities >80% = Priority
   - Momentum >70% = Act fast

4. **Monitor Trends**
   - Check weekly
   - Track changes over time

## 📱 Mobile Quick Access

Bookmark these:
- Sync: `/dashboard/43/trendsense/sync`
- Trends: `/dashboard/43/trendsense/trends`
- Opportunities: `/dashboard/43/trendsense/opportunities`

## 🎓 Example Workflow

```
Monday: Sync data
    ↓
Tuesday: Review trends
    ↓
Wednesday: Check opportunities
    ↓
Thursday: Plan actions
    ↓
Friday: Implement top 3 recommendations
```

## 📈 Success Metrics

Track these weekly:
- ✅ New opportunities identified
- ✅ Trends aligned with products
- ✅ Actions taken
- ✅ Business impact

---

**Need help?** Check `/dashboard/43/trendsense/api-test` to verify connectivity
