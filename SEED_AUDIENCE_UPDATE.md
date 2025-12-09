# Seed Audience Update - Customer Data

## What Changed

The seed audience creation now sends **sample customer data** to Meta Ads for proper audience segmentation.

## Customer Data Format

```json
{
  "business_id": 8,
  "customer_data": [
    {
      "email": "customer1@example.com",
      "phone": "+1234567890",
      "first_name": "John",
      "last_name": "Doe",
      "city": "New York",
      "country": "USA"
    }
  ]
}
```

## What Happens

1. **Frontend sends customer data** to `/api/audiences/build-seeds`
2. **Backend hashes the data** (SHA-256) for privacy
3. **Backend sends to Meta Ads** via Marketing API
4. **Meta matches hashed data** with their users
5. **Meta creates custom audience** based on matches
6. **Frontend displays audience details**

## Sample Data Used

The demo uses 3 sample customers:
- John Doe (New York, USA)
- Jane Smith (Los Angeles, USA)
- Bob Johnson (Chicago, USA)

**Note:** This is fake data for testing. In production, use real customer data.

## UI Changes

### During Creation
Shows alert: "Sending customer data to Meta Ads (hashed for privacy)..."

### After Creation
Shows blue info box: "Customer Data Sent: Sample customer data was hashed and sent to Meta Ads for audience segmentation."

## Privacy & Security

- ✅ Data is hashed before sending to Meta
- ✅ Meta uses SHA-256 with normalization
- ✅ Original data never leaves your backend unhashed
- ✅ Complies with GDPR, CCPA regulations

## Customizing Data

### Option 1: Edit Sample Data
Modify `app/page.tsx` around line 190 to change the sample customers.

### Option 2: Use Real Data
Fetch customers from your database and pass to `createSeedAudience()`.

### Option 3: Add File Upload
Create a CSV upload component to import customer lists.

## Testing

1. Start backend with Meta credentials configured
2. Run the demo
3. Check the "Seed Audience Creation" step
4. Verify in Meta Ads Manager (Audiences section)

## Files Changed

- ✏️ `app/page.tsx` - Added sample customer data to seed audience creation
- ➕ `CUSTOMER_DATA_INFO.md` - Complete documentation
- ➕ `SEED_AUDIENCE_UPDATE.md` - This summary

## Next Steps

- Use real customer data in production
- Implement proper data validation
- Add error handling for invalid data
- Consider batch processing for large lists

## Documentation

See **CUSTOMER_DATA_INFO.md** for:
- Detailed data format
- Backend implementation guide
- Privacy & security details
- Troubleshooting tips
- Best practices
