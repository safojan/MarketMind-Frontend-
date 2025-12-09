# Quick Start Guide

## 🚀 Get Running in 3 Steps

### Step 1: Start Backend
```bash
# In your backend directory
npm start

# Wait for:
# ✅ API Endpoints: http://localhost:5500
```

### Step 2: Start Frontend
```bash
# In this directory
pnpm dev

# Opens at: http://localhost:3000
```

### Step 3: Test It
Visit: `http://localhost:3000/api-test`

Click "Test API Connection" - should show ✅ green success.

---

## 📋 What Each Page Does

### Main Demo (`/`)
Full workflow demo:
1. Enter business URL (e.g., `example.com`)
2. Scrapes website data
3. Generates campaign recommendations
4. Creates Meta Ads audiences

### API Test (`/api-test`)
Quick connection test:
- Checks if backend is reachable
- Shows API health status
- Lists available businesses

---

## 🔧 Common Commands

```bash
# Check if backend is running
pnpm run check-backend

# Start development server
pnpm dev

# Build for production
pnpm build

# Run production build
pnpm start

# Lint code
pnpm lint
```

---

## 🐛 Quick Fixes

### Backend Not Running?
```bash
curl http://localhost:5500/health
# If fails → start backend first
```

### Wrong API URL?
```bash
# Check .env file
cat .env
# Should show: NEXT_PUBLIC_API_URL=http://localhost:5500/api
```

### Data Not Showing?
1. Open browser DevTools (F12)
2. Check Console for errors
3. Check Network tab for failed requests
4. See TROUBLESHOOTING.md for details

---

## 📚 Documentation

- **SETUP.md** - Detailed setup instructions
- **TROUBLESHOOTING.md** - Fix common issues
- **Backend API Docs** - http://localhost:5500/api/docs

---

## ✅ Checklist

Before starting:
- [ ] Node.js 18+ installed
- [ ] pnpm installed (`npm install -g pnpm`)
- [ ] Backend code available
- [ ] Backend dependencies installed
- [ ] `.env` file exists with `NEXT_PUBLIC_API_URL`

To verify everything works:
- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] `/api-test` shows green success
- [ ] Can enter URL and see business data
- [ ] Browser console has no red errors

---

## 🎯 Test URLs

Try these for testing:

**Simple sites:**
- `example.com`
- `wikipedia.org`

**E-commerce:**
- Your actual business URL

**Note:** Scraping may take 2-5 minutes depending on site size and LLM speed.

---

## 📞 Need Help?

1. Check TROUBLESHOOTING.md
2. Look at browser console errors
3. Check backend terminal logs
4. Test endpoints with curl
5. Visit backend API docs

---

## 🎨 Project Structure

```
frontend/
├── app/
│   ├── page.tsx           # Main demo page
│   └── api-test/
│       └── page.tsx       # Connection test
├── lib/
│   ├── api-client.ts      # API calls
│   ├── types.ts           # TypeScript types
│   └── utils.ts           # Utilities
├── .env                   # Environment config
└── package.json           # Dependencies

backend/
└── (your Express API)
```

---

## 🔄 Typical Workflow

1. **Start backend** → Wait for "✅ Running"
2. **Start frontend** → Opens browser automatically
3. **Test connection** → Visit `/api-test`
4. **Run demo** → Visit `/` and enter URL
5. **Monitor logs** → Watch both terminals
6. **Debug issues** → Check browser console + backend logs

---

## 💡 Pro Tips

- Keep both terminal windows visible
- Use browser DevTools Network tab to debug API calls
- Backend Swagger docs are interactive - try endpoints there first
- Start with simple URLs before complex sites
- Check backend logs for detailed error messages
- Hard refresh browser (Cmd+Shift+R) after .env changes

---

**Ready?** Start with Step 1 above! 🚀
