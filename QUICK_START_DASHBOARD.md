# Quick Start - New Dashboard

## 🚀 Getting Started

### 1. Start Your Backend
```bash
cd backend
npm run dev
# Backend should be running on http://localhost:5500
```

### 2. Start Your Frontend
```bash
cd frontend
npm run dev
# Frontend should be running on http://localhost:3000
```

### 3. Test the Flow

#### Step 1: Visit Homepage
Open `http://localhost:3000` in your browser

#### Step 2: Enter Business URL
Try one of these:
- `https://www.czone.com.pk/`
- `czone.com.pk`
- Any business website URL

#### Step 3: Wait for Processing
- You'll see a loading indicator
- System calls your backend API
- Automatically redirects to dashboard

#### Step 4: Explore Dashboard
You'll land on `/dashboard/[businessId]` with:
- **Sidebar** on the left with navigation
- **Business Profile** as the home page
- **Scraping status** badge (if processing)

#### Step 5: Navigate Sections
Click on sidebar items:
- **Business Profile** - View complete business info
- **Products & Services** - Browse extracted products
- **Recommendations** - See AI-generated insights
- **Audiences** - Create Meta Ads audiences
- **Campaigns** - Manage campaigns (placeholder)

## 📋 What to Check

### Business Profile Page
✅ Business name and industry displayed
✅ Description shown
✅ Contact details (if available)
✅ Entity counts (products, services, value props)
✅ Value propositions listed
✅ Scraping progress bar (if processing)

### Products & Services Page
✅ Products tab shows all products
✅ Product images display (from metadata.imageUrl)
✅ Prices shown with currency
✅ Services tab shows all services
✅ Source URLs are clickable

### Recommendations Page
✅ Industry benchmarks displayed
✅ Strategic recommendations listed
✅ Priority badges shown
✅ Debug panel available
✅ Refresh button works

### Audiences Page
✅ Create button opens form
✅ JSON input accepts customer data
✅ Sample data button works
✅ Privacy notice displayed

## 🔄 Real-time Features

### Scraping Status
When you enter a **new** business URL:
1. Sidebar shows "processing" badge
2. Business profile shows progress bar
3. Updates every 5 seconds
4. Completes automatically
5. Data refreshes when done

### Example Progress Display
```
Extracting business data from website...
[████████░░░░░░░░░░░░] 40%
47 of 100 pages processed
```

## 🧪 Test Scenarios

### Scenario 1: New Business
```
1. Enter: https://www.czone.com.pk/
2. Wait for redirect
3. See "processing" badge in sidebar
4. Watch progress bar update
5. Navigate to Products page
6. See products loading
7. Wait for scraping to complete
8. Refresh to see all products
```

### Scenario 2: Existing Business
```
1. Enter same URL again
2. Instant redirect (cached)
3. No scraping badge
4. All data immediately available
5. Navigate freely between pages
```

### Scenario 3: Create Audience
```
1. Navigate to Audiences page
2. Click "Create Seed Audience"
3. Click "Use Sample Data"
4. Wait for creation
5. See audience in list
```

### Scenario 4: View Recommendations
```
1. Navigate to Recommendations page
2. Wait for AI generation
3. See benchmarks and recommendations
4. Click "Show Raw Data" in debug panel
5. Click Refresh to regenerate
```

## 🐛 Troubleshooting

### Issue: Redirect doesn't work
**Solution**: Check backend is running on port 5500

### Issue: Scraping status not updating
**Solution**: Check browser console for polling errors

### Issue: Products have no images
**Solution**: Normal - not all products have images in metadata

### Issue: Recommendations empty
**Solution**: Click refresh button or check backend logs

### Issue: Can't create audience
**Solution**: Verify JSON format is correct

## 📊 Sample Data

### Valid Customer Data JSON
```json
[
  {
    "email": "customer1@example.com",
    "phone": "+1234567890",
    "first_name": "John",
    "last_name": "Doe",
    "city": "New York",
    "country": "USA"
  },
  {
    "email": "customer2@example.com",
    "phone": "+1234567891",
    "first_name": "Jane",
    "last_name": "Smith",
    "city": "Los Angeles",
    "country": "USA"
  }
]
```

## 🎯 Expected Results

### For Computer Zone Pakistan
- **Business Name**: Computer Zone Pakistan
- **Industry**: Technology
- **Category**: E-commerce
- **Products**: ~40+ products with images
- **Services**: Few or none
- **Value Props**: 4 items (free shipping, prices, warranty)

### API Calls Made
1. `POST /api/onboarding/ingest` - Initial business creation
2. `GET /api/onboarding/businesses/43` - Get business details
3. `GET /api/onboarding/crawl/status/{jobId}` - Poll status (if new)
4. `GET /api/recommend/43` - Get recommendations
5. `POST /api/audiences/build-seeds` - Create audience

## 📱 Mobile Testing

The dashboard is fully responsive:
- Sidebar collapses on mobile
- Cards stack vertically
- Touch-friendly buttons
- Readable text sizes

## ⚡ Performance Tips

### Fast Navigation
- All pages load independently
- No need to wait for scraping to complete
- Navigate freely while processing

### Efficient Polling
- Only polls when scraping is active
- Stops after 5 minutes max
- Updates sidebar badge in real-time

### Image Loading
- Product images lazy load
- Graceful fallback for missing images
- No layout shift

## 🎨 UI Features

### Loading States
- Skeleton loaders on initial load
- Spinners for actions
- Progress bars for scraping
- Disabled states during processing

### Visual Feedback
- Active nav item highlighted
- Hover states on buttons
- Badge colors for status
- Alert messages for errors

### Accessibility
- Keyboard navigation
- Focus indicators
- Screen reader friendly
- ARIA labels

## 📚 Documentation

For more details, see:
- `DASHBOARD_UPDATE.md` - Feature documentation
- `FRONTEND_STRUCTURE.md` - Code architecture
- `IMPLEMENTATION_SUMMARY.md` - Complete overview

## ✅ Success Criteria

You'll know it's working when:
1. ✅ URL input redirects to dashboard
2. ✅ Sidebar shows business name
3. ✅ Business profile displays data
4. ✅ Products page shows items with images
5. ✅ Recommendations generate successfully
6. ✅ Audiences can be created
7. ✅ Scraping status updates in real-time
8. ✅ Navigation works smoothly

## 🎉 You're Done!

The dashboard is ready to use. Enjoy exploring the new interface!

For questions or issues, check the documentation files or review the code comments.
