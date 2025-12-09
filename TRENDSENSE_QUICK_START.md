# TrendSense Quick Start Guide

## 🚀 Access TrendSense

Visit: **http://localhost:3000/dashboard/43/trendsense**

## 📍 Navigation

### Main Sidebar
Look for the **TrendSense** menu item in your dashboard sidebar (with the TrendingUp icon 📈)

### Sub-Navigation
Once in TrendSense, you'll see a horizontal navigation bar with:
- **Overview** - Main dashboard with all features
- **Signals** - Data collection and analysis
- **Trends** - AI-powered trend detection
- **Forecasting** - Predictive analytics
- **Opportunities** - Market opportunities
- **Recommendations** - Smart suggestions
- **Attribution** - Marketing ROI
- **Competitors** - Competitor tracking
- **Monitoring** - Alerts and notifications

## 🎯 Key Features

### 1. Signals Harvesting
**URL**: `/dashboard/43/trendsense/signals`
- View signal statistics
- Test new signals
- Monitor data sources
- Track confidence scores

### 2. Trend Analysis
**URL**: `/dashboard/43/trendsense/trends`
- View trend clusters
- Track momentum scores
- Analyze keywords
- Monitor strength metrics

### 3. Forecasting
**URL**: `/dashboard/43/trendsense/forecasting`
- View predictions
- Check confidence intervals
- Track trend directions
- Analyze forecast accuracy

### 4. Opportunities
**URL**: `/dashboard/43/trendsense/opportunities`
- High-priority opportunities
- Multi-factor scoring
- Priority rankings
- Actionable insights

## 🔧 Configuration

### Environment Variables
Make sure your `.env` file has:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

### Backend API
TrendSense connects to these endpoints:
- `/api/v1/signals/*`
- `/api/v1/clustering/*`
- `/api/v1/forecasting/*`
- `/api/v1/opportunities/*`

## 💡 Tips

1. **Start with Signals**: Add data sources in the Signals page first
2. **Wait for Processing**: Trends and forecasts are generated automatically
3. **Check Status**: Look for the green "All systems operational" indicator
4. **Empty States**: Pages show helpful messages when no data is available
5. **Error Handling**: If backend is down, pages gracefully show empty states

## 🎨 UI Features

- **Responsive Design**: Works on mobile and desktop
- **Real-time Updates**: Data refreshes automatically
- **Status Indicators**: Color-coded badges for priorities and statuses
- **Empty States**: Helpful guidance when no data exists
- **Loading States**: Smooth loading experiences

## 📊 Data Flow

1. **Add Signals** → Signals page
2. **Process Data** → Backend clustering
3. **View Trends** → Trends page
4. **Generate Forecasts** → Forecasting page
5. **Identify Opportunities** → Opportunities page
6. **Get Recommendations** → Recommendations page

## 🐛 Troubleshooting

### No Data Showing?
- Check if backend API is running
- Verify `NEXT_PUBLIC_API_BASE_URL` is set correctly
- Add signals first to generate trends

### Navigation Not Working?
- Clear browser cache
- Restart Next.js dev server
- Check console for errors

### Styling Issues?
- Ensure Tailwind CSS is configured
- Check if shadcn/ui components are installed
- Verify `globals.css` is imported

## 📝 Next Steps

1. **Test the Integration**: Visit each page and verify it loads
2. **Add Backend Data**: Populate your backend with test data
3. **Customize Styling**: Adjust colors and layouts to match your brand
4. **Implement Placeholders**: Complete the recommendation and attribution pages
5. **Add More Features**: Extend with additional TrendSense capabilities
