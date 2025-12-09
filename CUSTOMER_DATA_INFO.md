# Customer Data for Seed Audience

## Overview

The seed audience creation step sends customer data to Meta Ads for audience segmentation. This data is hashed by Meta for privacy before being used.

## What Data is Sent

The frontend sends sample customer data in this format:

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
    },
    {
      "email": "customer2@example.com",
      "phone": "+1234567891",
      "first_name": "Jane",
      "last_name": "Smith",
      "city": "Los Angeles",
      "country": "USA"
    },
    {
      "email": "customer3@example.com",
      "phone": "+1234567892",
      "first_name": "Bob",
      "last_name": "Johnson",
      "city": "Chicago",
      "country": "USA"
    }
  ]
}
```

## How It Works

1. **Frontend sends customer data** to your backend at `/api/audiences/build-seeds`
2. **Backend hashes the data** using Meta's hashing requirements (SHA-256)
3. **Backend sends hashed data to Meta Ads** via Meta's Marketing API
4. **Meta matches hashed data** with their user database
5. **Meta creates a custom audience** based on matched users
6. **Backend returns audience details** to frontend

## Privacy & Security

### Data Hashing
- All PII (email, phone, name) is hashed before sending to Meta
- Meta uses SHA-256 hashing with normalization
- Original data never leaves your backend unhashed

### What Meta Receives
Meta receives hashed versions like:
```
email: "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3"
phone: "b3d8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8"
```

### Data Usage
- Meta uses hashed data to match with their users
- Matched users are added to your custom audience
- No raw PII is stored or shared
- Complies with GDPR, CCPA, and other privacy regulations

## Sample Data in Demo

The demo uses **fake sample data** for testing:
- Emails: `customer1@example.com`, `customer2@example.com`, etc.
- Phones: `+1234567890`, `+1234567891`, etc.
- Names: John Doe, Jane Smith, Bob Johnson
- Locations: New York, Los Angeles, Chicago

**Note:** In production, you would use real customer data from your CRM or database.

## Customizing Customer Data

### Option 1: Modify Sample Data in Frontend

Edit `app/page.tsx` around line 190:

```typescript
const sampleCustomerData = [
  {
    email: "your-customer@example.com",
    phone: "+1234567890",
    first_name: "Customer",
    last_name: "Name",
    city: "City",
    country: "Country"
  },
  // Add more customers...
];
```

### Option 2: Fetch from Your Database

Modify the frontend to fetch real customer data:

```typescript
// Fetch customers from your backend
const customersResponse = await fetch(`/api/businesses/${businessId}/customers`);
const customers = await customersResponse.json();

// Send to Meta
const seedResponse = await apiClient.createSeedAudience(businessId, customers);
```

### Option 3: Upload CSV

Add a file upload component:

```typescript
const handleFileUpload = (file: File) => {
  // Parse CSV
  // Convert to customer data format
  // Send to backend
};
```

## Required Fields

### Minimum Required
At least one of:
- `email`
- `phone`

### Recommended Fields
For better matching:
- `email` (normalized: lowercase, trimmed)
- `phone` (E.164 format: +1234567890)
- `first_name` (lowercase, trimmed)
- `last_name` (lowercase, trimmed)
- `city` (lowercase, trimmed)
- `country` (2-letter ISO code: US, UK, etc.)

### Optional Fields
- `state` (2-letter code: CA, NY, etc.)
- `zip` (postal code)
- `date_of_birth` (YYYYMMDD format)
- `gender` (m/f)

## Backend Implementation

Your backend should:

1. **Receive customer data**
```javascript
app.post('/api/audiences/build-seeds', async (req, res) => {
  const { business_id, customer_data } = req.body;
  // ...
});
```

2. **Normalize data**
```javascript
const normalized = customer_data.map(customer => ({
  email: customer.email?.toLowerCase().trim(),
  phone: normalizePhone(customer.phone),
  first_name: customer.first_name?.toLowerCase().trim(),
  // ...
}));
```

3. **Hash data**
```javascript
const crypto = require('crypto');

const hashed = normalized.map(customer => ({
  email: customer.email ? crypto.createHash('sha256').update(customer.email).digest('hex') : undefined,
  phone: customer.phone ? crypto.createHash('sha256').update(customer.phone).digest('hex') : undefined,
  // ...
}));
```

4. **Send to Meta**
```javascript
const response = await fetch(
  `https://graph.facebook.com/v18.0/${adAccountId}/customaudiences`,
  {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name: 'Seed Audience',
      subtype: 'CUSTOM',
      customer_file_source: 'USER_PROVIDED_ONLY',
      data: hashed
    })
  }
);
```

## Testing

### Test with Sample Data
The demo automatically uses sample data - just run the flow!

### Test with Real Data
1. Replace sample data in `app/page.tsx`
2. Or modify backend to fetch from your database
3. Ensure Meta credentials are configured
4. Run the demo and check Meta Ads Manager

### Verify in Meta Ads Manager
1. Go to Meta Ads Manager
2. Navigate to Audiences
3. Look for your newly created audience
4. Check the audience size (may take time to populate)

## Troubleshooting

### Audience Size is 0
- **Cause:** No matches found in Meta's database
- **Solution:** Use real customer data with valid emails/phones

### "Invalid customer data" Error
- **Cause:** Data format is incorrect
- **Solution:** Check field names and formats match Meta's requirements

### "Meta credentials not configured" Error
- **Cause:** Missing `META_ACCESS_TOKEN` or `META_AD_ACCOUNT_ID`
- **Solution:** Add credentials to backend `.env` file

### Hashing Issues
- **Cause:** Data not normalized before hashing
- **Solution:** Lowercase, trim, and format data before hashing

## Best Practices

1. **Normalize before hashing** - Lowercase, trim whitespace
2. **Use E.164 phone format** - Include country code: +1234567890
3. **Validate email addresses** - Check format before sending
4. **Remove duplicates** - Deduplicate customer list
5. **Batch processing** - Send in batches of 10,000 for large lists
6. **Error handling** - Handle partial failures gracefully
7. **Privacy compliance** - Get user consent before sharing data
8. **Secure storage** - Never log or store unhashed PII

## Resources

- [Meta Custom Audiences API](https://developers.facebook.com/docs/marketing-api/audiences/guides/custom-audiences)
- [Meta Data Hashing](https://developers.facebook.com/docs/marketing-api/audiences/guides/custom-audiences#hash)
- [Privacy & Compliance](https://www.facebook.com/business/help/112061095610075)

## Summary

The seed audience creation sends customer data (hashed) to Meta Ads for audience segmentation. The demo uses sample data, but in production you would use real customer data from your CRM or database.
