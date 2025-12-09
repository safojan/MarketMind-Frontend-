# Marketing Campaign Frontend

Next.js frontend for the Marketing Campaign Goals & Audience Builder API.

**Bussiness Profile**
<img width="1440" height="816" alt="Home Screen" src="https://github.com/user-attachments/assets/4df530f0-24d0-4c0d-a9aa-bb37f045b942" />

**Products or Services offer by the bussiness**
<img width="1438" height="813" alt="Screenshot 2025-12-09 at 17 16 03" src="https://github.com/user-attachments/assets/436b87aa-8c96-4c6e-9688-d0a4341157dc" />

**Industry based recommendation**
<img width="1440" height="814" alt="Screenshot 2025-12-09 at 17 16 11" src="https://github.com/user-attachments/assets/0803f98f-29bd-434e-b9ce-cafda13440f8" />



**Seed Audinace**
<img width="1439" height="808" alt="Screenshot 2025-12-09 at 17 16 18" src="https://github.com/user-attachments/assets/eec67144-63a3-4b82-8d92-f413cd41b116" />


**TrendSense**
<img width="1439" height="813" alt="Trendsense Home" src="https://github.com/user-attachments/assets/2229c9a3-fc79-423f-a95c-6429df5bc88a" />

**TrendSense Signals**

<img width="1185" height="757" alt="Screenshot 2025-12-09 at 17 24 19" src="https://github.com/user-attachments/assets/f8342277-c9cb-4683-a35c-407adcdb24a1" />
<img width="1185" height="757" alt="Screenshot 2025-12-09 at 17 24 11" src="https://github.com/user-attachments/assets/b408ae25-bf29-4f90-9e15-9320144fd10e" />
<img width="1188" height="755" alt="Screenshot 2025-12-09 at 17 24 00" src="https://github.com/user-attachments/assets/5b2587a6-1cff-430a-be82-58d490af16d2" />

**Adverisemment Genration**
<img width="1439" height="810" alt="Screenshot 2025-12-09 at 17 16 38" src="https://github.com/user-attachments/assets/e597a153-cc49-4eaf-b8a7-636ab64698dd" />

## 🚀 Quick Start

```bash
# 1. Start your backend first
cd /path/to/backend
npm start

# 2. Install dependencies
pnpm install

# 3. Start frontend
pnpm dev

# 4. Visit http://localhost:3000
```

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - Get running in 3 steps
- **[SETUP.md](SETUP.md)** - Detailed setup instructions
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Fix common issues
- **[TEST_RECOMMENDATIONS.md](TEST_RECOMMENDATIONS.md)** - Test recommendations endpoint
- **[RECOMMENDATIONS_UPDATE.md](RECOMMENDATIONS_UPDATE.md)** - Latest changes summary

## ✨ Features

### Main Demo Page (`/`)
Complete workflow demonstration:
1. **Business Ingestion** - Scrape website data
2. **Entity Extraction** - Extract products, services, pricing
3. **Campaign Goals** - Generate AI-powered recommendations
4. **Audience Creation** - Create Meta Ads audiences

### API Test Page (`/api-test`)
Quick connection testing:
- Verify backend is reachable
- Test API endpoints
- Show detailed error messages

### Debug Panel
- View raw API responses
- Inspect backend data structure
- Debug data flow issues

## 🔧 Configuration

### Environment Variables

Create/verify `.env` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:5500/api
```

### Backend Requirements

Your backend must be running on `http://localhost:5500` with these endpoints:
- `POST /api/onboarding/ingest`
- `GET /api/onboarding/businesses/:id`
- `GET /api/recommend/:businessId`
- `POST /api/audiences/build-seeds`
- `GET /api/audiences/lookalikes/:seedId`

## 🎯 Key Features

### Flexible Data Display
The frontend automatically displays **all data** from your backend:
- Handles multiple response formats
- Shows custom fields automatically
- Graceful error handling
- Continues flow even if optional features fail

### Debug Tools
- **Debug Panel**: Shows raw JSON from backend
- **Console Logs**: Detailed logging of all API calls
- **Test Page**: Quick connection verification

### Error Handling
- Clear error messages
- Graceful degradation
- Continues flow on non-critical failures
- Helpful troubleshooting tips

## 📋 Common Commands

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Run production build
pnpm lint             # Lint code

# Testing
pnpm check-backend    # Verify backend is running
```

## 🐛 Troubleshooting

### Backend Not Running
```bash
curl http://localhost:5500/health
# If fails → start backend first
```

### Data Not Showing
1. Open browser DevTools (F12)
2. Check Console for errors
3. Check Network tab for failed requests
4. Click "Show Raw Data" in debug panel
5. See [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

### Recommendations Not Displaying
1. Visit `/api-test` to verify connection
2. Check debug panel for raw response
3. Test backend directly: `curl http://localhost:5500/api/recommend/123`
4. See [TEST_RECOMMENDATIONS.md](TEST_RECOMMENDATIONS.md)

## 📁 Project Structure

```
├── app/
│   ├── page.tsx              # Main demo page
│   └── api-test/
│       └── page.tsx          # Connection test page
├── components/
│   ├── ui/                   # shadcn/ui components
│   └── debug-panel.tsx       # Debug component
├── lib/
│   ├── api-client.ts         # API client
│   ├── types.ts              # TypeScript types
│   ├── url-parser.ts         # URL utilities
│   └── utils.ts              # Helper functions
├── .env                      # Environment config
└── package.json              # Dependencies
```

## 🔄 Typical Workflow

1. **Start backend** → Wait for "✅ Running"
2. **Start frontend** → Opens browser automatically
3. **Test connection** → Visit `/api-test`
4. **Run demo** → Visit `/` and enter URL
5. **Monitor logs** → Watch both terminals
6. **Debug issues** → Check browser console + backend logs

## 💡 Pro Tips

- Keep both terminal windows visible
- Use browser DevTools Network tab to debug API calls
- Backend Swagger docs are interactive: `http://localhost:5500/api/docs`
- Start with simple URLs before complex sites
- Check backend logs for detailed error messages
- Hard refresh browser (Cmd+Shift+R) after .env changes
- Use debug panel to see exact backend responses

## 🎨 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

## 📞 Getting Help

1. Check documentation files above
2. Look at browser console errors
3. Check backend terminal logs
4. Test endpoints with curl
5. Visit backend API docs: `http://localhost:5500/api/docs`

## ✅ Pre-flight Checklist

Before starting:
- [ ] Node.js 18+ installed
- [ ] pnpm installed
- [ ] Backend code available
- [ ] Backend running on port 5500
- [ ] `.env` file exists
- [ ] CORS enabled in backend

To verify everything works:
- [ ] Backend health check passes
- [ ] Frontend starts without errors
- [ ] `/api-test` shows green success
- [ ] Can enter URL and see business data
- [ ] Browser console has no red errors

## 🚦 Status Indicators

### ✅ Everything Working
- Green badges on all steps
- Data displays correctly
- No console errors
- Debug panel shows valid JSON

### ⚠️ Partial Success
- Some steps complete, others skip
- Optional features fail gracefully
- Flow continues to completion
- Warnings in console

### ❌ Critical Failure
- Red error message
- Flow stops
- Check backend logs
- See TROUBLESHOOTING.md

## 📝 License

[Your License Here]

## 🤝 Contributing

[Your Contributing Guidelines Here]

---

**Need help?** Start with [QUICK_START.md](QUICK_START.md) or [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
# MarketMind-Frontend-






