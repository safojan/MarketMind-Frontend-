# Testing Checklist

## Pre-Testing Setup

### Backend
- [ ] Backend server is running on `http://localhost:5500`
- [ ] Database is connected and accessible
- [ ] All API endpoints are working
- [ ] LLM service is configured (if using local LLM)

### Frontend
- [ ] Frontend server is running on `http://localhost:3000`
- [ ] No TypeScript errors in console
- [ ] No build errors
- [ ] Environment variables set (if any)

## 1. Landing Page Tests

### Visual Check
- [ ] Page loads without errors
- [ ] Hero section displays correctly
- [ ] URL input field is visible
- [ ] "Analyze" button is present
- [ ] Feature cards display at bottom
- [ ] Responsive on mobile

### Functionality
- [ ] Can type in URL input field
- [ ] Button is disabled when input is empty
- [ ] Button is enabled when URL is entered
- [ ] Pressing Enter submits the form
- [ ] Loading state shows when processing
- [ ] Error message displays on API failure

### Test Cases
- [ ] Enter valid URL: `https://www.czone.com.pk/`
- [ ] Enter URL without protocol: `czone.com.pk`
- [ ] Enter URL with www: `www.czone.com.pk`
- [ ] Enter invalid URL: `not-a-url`
- [ ] Submit empty form (should be disabled)

## 2. URL Processing & Redirect

### API Integration
- [ ] POST request sent to `/api/onboarding/ingest`
- [ ] Request includes normalized URL
- [ ] Response received successfully
- [ ] business_id extracted correctly
- [ ] Redirect happens automatically

### Test Cases
- [ ] New business URL (first time)
  - [ ] Shows loading indicator
  - [ ] Redirects to `/dashboard/[id]`
  - [ ] Dashboard loads successfully
  
- [ ] Existing business URL (cached)
  - [ ] Shows loading indicator
  - [ ] Redirects to `/dashboard/[id]`
  - [ ] Dashboard loads immediately

## 3. Dashboard Layout Tests

### Visual Check
- [ ] Sidebar displays on left
- [ ] Logo and title visible
- [ ] Business name shows in sidebar
- [ ] Industry badge displays
- [ ] Navigation menu items visible
- [ ] Icons display correctly
- [ ] Active nav item highlighted
- [ ] "Back to Home" button present
- [ ] Main content area displays

### Sidebar Navigation
- [ ] "Business Profile" link works
- [ ] "Products & Services" link works
- [ ] "Recommendations" link works
- [ ] "Audiences" link works
- [ ] "Campaigns" link works
- [ ] Active state updates on click
- [ ] URL changes on navigation
- [ ] Back button returns to home

### Scraping Status (New Business)
- [ ] Status badge appears in sidebar
- [ ] Badge shows "processing" or "queued"
- [ ] Badge has loading spinner
- [ ] Badge updates in real-time
- [ ] Badge disappears when complete

### Responsive Design
- [ ] Sidebar collapses on mobile
- [ ] Navigation accessible on mobile
- [ ] Content adjusts to screen size

## 4. Business Profile Page Tests

### Visual Check
- [ ] Business name displays as heading
- [ ] Industry and category badges show
- [ ] Refresh button present
- [ ] Business information card displays
- [ ] Entity statistics cards show
- [ ] Value propositions section visible

### Scraping Progress (New Business)
- [ ] Progress alert displays
- [ ] Progress bar shows percentage
- [ ] Page count displays (X of Y)
- [ ] Updates every 5 seconds
- [ ] Disappears when complete

### Business Information
- [ ] Description displays correctly
- [ ] Website URL is clickable
- [ ] Email displays (if available)
- [ ] Phone displays (if available)
- [ ] Location displays (if available)
- [ ] External link icon works

### Entity Statistics
- [ ] Products count is correct
- [ ] Services count is correct
- [ ] Value propositions count is correct
- [ ] Icons display properly

### Value Propositions
- [ ] All value props listed
- [ ] Names display correctly
- [ ] Descriptions show (if available)
- [ ] Cards styled properly

### Functionality
- [ ] Refresh button works
- [ ] Loading state during refresh
- [ ] Data updates after refresh
- [ ] No errors in console

## 5. Products & Services Page Tests

### Visual Check
- [ ] Page title displays
- [ ] Tab navigation shows
- [ ] Products tab active by default
- [ ] Services tab clickable
- [ ] Product count in tab label

### Products Tab
- [ ] All products display
- [ ] Grid layout (3 columns on desktop)
- [ ] Product cards styled correctly
- [ ] Product images load
- [ ] Missing images handled gracefully
- [ ] Product names display
- [ ] Prices show with currency
- [ ] Descriptions visible
- [ ] Source URLs clickable
- [ ] External link icons work

### Services Tab
- [ ] Tab switches correctly
- [ ] All services display
- [ ] Grid layout (2 columns on desktop)
- [ ] Service cards styled correctly
- [ ] Service names display
- [ ] Prices show (if available)
- [ ] Descriptions visible
- [ ] Source URLs clickable

### Empty States
- [ ] "No products" message if empty
- [ ] "No services" message if empty
- [ ] Icons display in empty states

### Responsive Design
- [ ] Grid adjusts on mobile (1 column)
- [ ] Cards stack properly
- [ ] Images scale correctly

## 6. Recommendations Page Tests

### Visual Check
- [ ] Page title displays
- [ ] Refresh button present
- [ ] Benchmarks section visible
- [ ] Recommendations section visible
- [ ] Debug panel available

### Loading State
- [ ] Loading spinner shows initially
- [ ] Loading message displays
- [ ] Page waits for API response

### Industry Benchmarks
- [ ] Benchmarks display in grid
- [ ] Metric names show
- [ ] Values display correctly
- [ ] Source info visible (if available)
- [ ] Cards styled properly
- [ ] Grid responsive (3 columns → 1 on mobile)

### Strategic Recommendations
- [ ] All recommendations listed
- [ ] Titles display
- [ ] Descriptions show
- [ ] Priority badges visible
- [ ] Badge colors correct (high/medium/low)
- [ ] Estimated impact shows (if available)
- [ ] Cards styled properly

### Debug Panel
- [ ] "Show Raw Data" button works
- [ ] Panel expands/collapses
- [ ] JSON data displays
- [ ] Syntax highlighting works
- [ ] Can copy data

### Functionality
- [ ] Refresh button works
- [ ] Loading state during refresh
- [ ] Data updates after refresh
- [ ] Error handling works
- [ ] Retry button on error

### Empty State
- [ ] Message shows if no data
- [ ] Generate button available
- [ ] Icon displays

## 7. Audiences Page Tests

### Visual Check
- [ ] Page title displays
- [ ] "Create Seed Audience" button visible
- [ ] Empty state shows initially
- [ ] Icon and message in empty state

### Create Audience Form
- [ ] Button opens form
- [ ] Form card displays
- [ ] Privacy notice visible
- [ ] JSON textarea present
- [ ] Placeholder text shows
- [ ] "Create" button present
- [ ] "Use Sample Data" button present

### Form Functionality
- [ ] Can type in textarea
- [ ] JSON validation works
- [ ] Valid JSON accepted
- [ ] Invalid JSON rejected
- [ ] Sample data button works
- [ ] Loading state during creation
- [ ] Success creates audience
- [ ] Form closes after creation

### Audience Display
- [ ] Created audience appears in list
- [ ] Audience card styled correctly
- [ ] Name displays
- [ ] Type badge shows (seed/lookalike)
- [ ] Size displays with formatting
- [ ] Platform shows
- [ ] Status badge visible
- [ ] Icon displays correctly

### Test Cases
- [ ] Create with valid JSON
- [ ] Create with sample data
- [ ] Try invalid JSON (should show error)
- [ ] Try empty JSON (button disabled)

## 8. Campaigns Page Tests

### Visual Check
- [ ] Page title displays
- [ ] "New Campaign" button visible
- [ ] Empty state shows
- [ ] Icon and message display
- [ ] "Create Campaign" button present

### Functionality
- [ ] Buttons are clickable
- [ ] No errors in console
- [ ] Ready for future implementation

## 9. Real-time Polling Tests

### Scraping Job Polling (New Business)
- [ ] Polling starts automatically
- [ ] Polls every 5 seconds
- [ ] Sidebar badge updates
- [ ] Progress bar updates
- [ ] Page count updates
- [ ] Stops when complete
- [ ] Stops when failed
- [ ] Stops after 5 minutes max
- [ ] Business data refreshes on complete

### Test Cases
- [ ] Enter new business URL
- [ ] Watch sidebar badge
- [ ] Watch progress bar
- [ ] Navigate to other pages during scraping
- [ ] Return to profile page
- [ ] Verify updates continue
- [ ] Wait for completion
- [ ] Verify badge disappears
- [ ] Verify data is complete

## 10. Error Handling Tests

### API Errors
- [ ] Invalid URL shows error
- [ ] Network error shows alert
- [ ] 404 error handled
- [ ] 500 error handled
- [ ] Timeout handled
- [ ] Retry button works

### UI Errors
- [ ] Missing images handled
- [ ] Empty data handled
- [ ] Invalid JSON handled
- [ ] Loading failures handled

### Test Cases
- [ ] Disconnect backend, try to submit URL
- [ ] Enter invalid business ID in URL
- [ ] Try to create audience with bad data
- [ ] Refresh recommendations with backend down

## 11. Navigation Tests

### Sidebar Navigation
- [ ] All links work
- [ ] Active state updates
- [ ] URL changes correctly
- [ ] Back button works
- [ ] Can navigate during scraping
- [ ] Can navigate during loading

### Browser Navigation
- [ ] Back button works
- [ ] Forward button works
- [ ] Refresh page works
- [ ] Direct URL access works
- [ ] Bookmark works

### Test Cases
- [ ] Navigate: Home → Products → Recommendations → Audiences
- [ ] Use browser back button
- [ ] Refresh page on each section
- [ ] Copy URL and open in new tab
- [ ] Bookmark a page and return later

## 12. Performance Tests

### Load Times
- [ ] Landing page loads quickly (<1s)
- [ ] Dashboard loads quickly (<2s)
- [ ] Page transitions are instant
- [ ] Images load progressively
- [ ] No layout shift

### Network
- [ ] Check Network tab in DevTools
- [ ] API calls are efficient
- [ ] No duplicate requests
- [ ] Polling doesn't overload
- [ ] Images lazy load

### Memory
- [ ] No memory leaks
- [ ] Polling stops when leaving page
- [ ] Components unmount properly

## 13. Accessibility Tests

### Keyboard Navigation
- [ ] Can tab through all elements
- [ ] Focus indicators visible
- [ ] Enter key submits forms
- [ ] Escape closes modals
- [ ] Arrow keys work in lists

### Screen Reader
- [ ] Headings are semantic
- [ ] Links have descriptive text
- [ ] Buttons have labels
- [ ] Images have alt text
- [ ] Loading states announced

### Color Contrast
- [ ] Text is readable
- [ ] Buttons have good contrast
- [ ] Links are distinguishable
- [ ] Disabled states clear

## 14. Mobile Tests

### Responsive Design
- [ ] Landing page responsive
- [ ] Dashboard responsive
- [ ] Sidebar collapses
- [ ] Navigation accessible
- [ ] Cards stack properly
- [ ] Images scale correctly
- [ ] Text is readable
- [ ] Buttons are tappable

### Touch Interactions
- [ ] Tap targets large enough
- [ ] Swipe works (if applicable)
- [ ] Scroll smooth
- [ ] No horizontal scroll

### Test Devices
- [ ] iPhone (Safari)
- [ ] Android (Chrome)
- [ ] Tablet (iPad)
- [ ] Small phone (<375px)

## 15. Browser Compatibility Tests

### Desktop Browsers
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Mobile Browsers
- [ ] Safari iOS
- [ ] Chrome Android
- [ ] Samsung Internet

## 16. Data Accuracy Tests

### Business Data
- [ ] Name matches backend
- [ ] Description matches
- [ ] Industry correct
- [ ] Category correct
- [ ] Contact info correct
- [ ] Location correct

### Products Data
- [ ] Count matches backend
- [ ] Names correct
- [ ] Prices correct
- [ ] Currency correct
- [ ] Images load from metadata
- [ ] Descriptions match

### Recommendations Data
- [ ] Benchmarks match backend
- [ ] Recommendations match
- [ ] Priorities correct
- [ ] Values formatted correctly

## 17. Edge Cases Tests

### Unusual Data
- [ ] Business with no products
- [ ] Business with no services
- [ ] Business with no value props
- [ ] Very long business name
- [ ] Very long description
- [ ] Missing images
- [ ] Missing prices
- [ ] Special characters in names

### Unusual Behavior
- [ ] Rapid navigation clicks
- [ ] Multiple refresh clicks
- [ ] Navigate during loading
- [ ] Close tab during scraping
- [ ] Return after long time

## 18. Integration Tests

### Complete Flow
- [ ] Enter URL on landing page
- [ ] Wait for redirect
- [ ] Verify dashboard loads
- [ ] Check sidebar shows business
- [ ] Navigate to Products
- [ ] Verify products display
- [ ] Navigate to Recommendations
- [ ] Verify recommendations load
- [ ] Navigate to Audiences
- [ ] Create seed audience
- [ ] Verify audience created
- [ ] Navigate back to Profile
- [ ] Verify all data present

### Multiple Businesses
- [ ] Enter first business URL
- [ ] Complete flow
- [ ] Go back to home
- [ ] Enter second business URL
- [ ] Verify new dashboard
- [ ] Verify correct business data

## 19. Console Checks

### No Errors
- [ ] No JavaScript errors
- [ ] No TypeScript errors
- [ ] No React warnings
- [ ] No network errors
- [ ] No 404s for assets

### Logging
- [ ] API calls logged
- [ ] Responses logged
- [ ] Errors logged
- [ ] State changes logged (if debug mode)

## 20. Final Verification

### Documentation
- [ ] README is clear
- [ ] Quick start guide works
- [ ] API documentation accurate
- [ ] Code comments helpful

### Code Quality
- [ ] No TypeScript errors
- [ ] No linting errors
- [ ] Code is formatted
- [ ] No unused imports
- [ ] No console.logs in production

### Deployment Ready
- [ ] Build succeeds
- [ ] No build warnings
- [ ] Environment variables documented
- [ ] Production config set

## Test Results Summary

### Passed: _____ / _____
### Failed: _____ / _____
### Blocked: _____ / _____

## Issues Found

| # | Issue | Severity | Status |
|---|-------|----------|--------|
| 1 |       |          |        |
| 2 |       |          |        |
| 3 |       |          |        |

## Notes

_Add any additional observations or comments here_

---

## Quick Test Script

For rapid testing, run through this minimal flow:

1. ✅ Visit `http://localhost:3000`
2. ✅ Enter `https://www.czone.com.pk/`
3. ✅ Click "Analyze"
4. ✅ Wait for redirect
5. ✅ Verify dashboard loads
6. ✅ Check sidebar shows "Computer Zone Pakistan"
7. ✅ Click "Products & Services"
8. ✅ Verify products display with images
9. ✅ Click "Recommendations"
10. ✅ Verify recommendations load
11. ✅ Click "Audiences"
12. ✅ Click "Use Sample Data"
13. ✅ Verify audience created
14. ✅ Navigate back to "Business Profile"
15. ✅ Verify all data present

If all 15 steps pass, the core functionality is working! ✅
