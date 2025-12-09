# Customer Data Input Feature

## Overview

The seed audience creation step now allows users to input their own customer data via a JSON textarea or use sample data for testing.

## How It Works

### Step 1: Complete Previous Steps
1. Enter business URL
2. Wait for scraping to complete
3. View business data
4. View campaign recommendations

### Step 2: Provide Customer Data
When the "Seed Audience Creation" step is reached, you'll see:
- A textarea for JSON input
- "Create Seed Audience" button
- "Use Sample Data" button
- Privacy notice about data hashing

### Step 3: Input Options

#### Option A: Use Sample Data (Quick Test)
Click "Use Sample Data" to automatically use 3 sample customers:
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
```

#### Option B: Paste Your Own Data
Paste JSON in one of these formats:

**Format 1: Array of customers**
```json
[
  {
    "email": "real-customer@example.com",
    "phone": "+923484123561",
    "first_name": "Safdar",
    "last_name": "Jan",
    "city": "Islamabad",
    "country": "Pakistan"
  },
  {
    "email": "another@example.com",
    "phone": "+923001234567",
    "first_name": "Ahmed",
    "last_name": "Khan",
    "city": "Karachi",
    "country": "Pakistan"
  }
]
```

**Format 2: Object with customer_data array**
```json
{
  "business_id": 8,
  "customer_data": [
    {
      "email": "customer@example.com",
      "phone": "+923484123561",
      "first_name": "Safdar",
      "last_name": "Jan",
      "city": "Islamabad",
      "country": "Pakistan"
    }
  ]
}
```

Both formats are accepted!

### Step 4: Create Audience
Click "Create Seed Audience" and the flow will:
1. Send data to your backend
2. Backend hashes the data
3. Backend sends to Meta Ads
4. Meta creates custom audience
5. Frontend displays audience details
6. Automatically creates lookalike audience
7. Shows completion

## Field Requirements

### Required Fields
At least one of:
- `email` - Email address (will be normalized and hashed)
- `phone` - Phone number in E.164 format (+1234567890)

### Optional Fields
- `first_name` - First name (improves matching)
- `last_name` - Last name (improves matching)
- `city` - City name (improves targeting)
- `country` - Country name or 2-letter code (improves targeting)
- `state` - State/province code
- `zip` - Postal code
- `date_of_birth` - Format: YYYYMMDD
- `gender` - "m" or "f"

### Best Practices

1. **Include as many fields as possible** - More data = better matching
2. **Use consistent formatting**:
   - Emails: lowercase, no spaces
   - Phones: E.164 format with country code (+1234567890)
   - Names: lowercase, no special characters
3. **Remove duplicates** - Each customer should appear once
4. **Validate data** - Check for typos and invalid formats

## Example Use Cases

### Use Case 1: CRM Export
Export customers from your CRM and format as JSON:
```json
[
  {"email": "customer1@company.com", "first_name": "John", "last_name": "Doe"},
  {"email": "customer2@company.com", "first_name": "Jane", "last_name": "Smith"}
]
```

### Use Case 2: Email List
Simple email list:
```json
[
  {"email": "subscriber1@example.com"},
  {"email": "subscriber2@example.com"},
  {"email": "subscriber3@example.com"}
]
```

### Use Case 3: Phone Numbers
SMS marketing list:
```json
[
  {"phone": "+1234567890"},
  {"phone": "+1234567891"},
  {"phone": "+1234567892"}
]
```

### Use Case 4: Full Customer Data
Complete customer profiles:
```json
[
  {
    "email": "customer@example.com",
    "phone": "+1234567890",
    "first_name": "John",
    "last_name": "Doe",
    "city": "New York",
    "state": "NY",
    "country": "USA",
    "zip": "10001"
  }
]
```

## Privacy & Security

### Data Hashing
- All PII is hashed using SHA-256 before sending to Meta
- Hashing happens on your backend, not in the browser
- Original data never reaches Meta unhashed

### What Gets Sent to Meta
```
Original: customer@example.com
Hashed:   a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3
```

### Compliance
- ✅ GDPR compliant (data minimization, hashing)
- ✅ CCPA compliant (privacy by design)
- ✅ Meta's data policies compliant
- ⚠️ Ensure you have user consent before sharing data

## UI Features

### Textarea
- Syntax highlighting (monospace font)
- Large input area (200px height)
- Placeholder with example format
- Disabled during processing

### Buttons
- **Create Seed Audience**: Parses and submits your JSON
- **Use Sample Data**: Quick test with fake data
- Both disabled during processing

### Validation
- Checks if JSON is valid
- Accepts array or object with customer_data
- Shows alert if format is invalid

### Loading State
- Shows spinner during processing
- Disables inputs
- Shows "Creating Audience..." message

### Privacy Notice
- Blue info box explaining data hashing
- Visible before submission
- Reassures users about privacy

## Error Handling

### Invalid JSON
```
Alert: "Invalid JSON format. Please check your input."
```
**Fix:** Check for missing commas, quotes, brackets

### Invalid Format
```
Alert: "Invalid format. Please provide an array of customer objects."
```
**Fix:** Ensure data is an array or has customer_data property

### Empty Data
Button is disabled if textarea is empty

### Backend Errors
If backend fails:
- Error shown in console
- Flow continues to completion
- User can try again

## Testing

### Test with Sample Data
1. Click "Use Sample Data"
2. Wait for audience creation
3. Check Meta Ads Manager

### Test with Custom Data
1. Paste your JSON
2. Click "Create Seed Audience"
3. Check browser console for logs
4. Verify in Meta Ads Manager

### Test with Invalid Data
1. Paste invalid JSON
2. Should show error alert
3. Fix and try again

## Tips

1. **Start with sample data** - Test the flow first
2. **Use small batches** - Test with 5-10 customers first
3. **Check formatting** - Use a JSON validator
4. **Monitor console** - Watch for errors
5. **Verify in Meta** - Check Ads Manager for audience

## Troubleshooting

### "Invalid JSON format"
- Check for syntax errors
- Use a JSON validator (jsonlint.com)
- Copy the placeholder example and modify it

### "Invalid format"
- Ensure data is an array: `[{...}, {...}]`
- Or object with customer_data: `{"customer_data": [{...}]}`

### Audience size is 0
- Use real customer data (not fake emails)
- Ensure emails/phones are valid
- Wait 24-48 hours for Meta to process

### Button not working
- Check if textarea has content
- Check browser console for errors
- Ensure backend is running

## Next Steps

After customer data is submitted:
1. Seed audience is created
2. Lookalike audience is automatically created
3. Flow completes
4. You can start a new demo

## Resources

- [Meta Custom Audiences](https://developers.facebook.com/docs/marketing-api/audiences)
- [JSON Validator](https://jsonlint.com/)
- [E.164 Phone Format](https://en.wikipedia.org/wiki/E.164)
- [CUSTOMER_DATA_INFO.md](./CUSTOMER_DATA_INFO.md) - Detailed technical docs
