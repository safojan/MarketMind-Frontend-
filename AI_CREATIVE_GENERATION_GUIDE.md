# AI Creative Generation System

## Overview

Fully automated AI-powered advertisement generation system that creates professional ad images for your business using:
- Business data from port 3000
- Market trends from TrendSense (port 8000)
- AI image generation model (localhost:1234)

## Features

### ✨ 100% Automated
- No manual prompt writing
- Auto-generates detailed prompts
- Combines business data + market intelligence
- One-click generation

### 🎨 Customization Options
- **Ad Type**: Product, Service, Brand, Promotional
- **Visual Style**: Modern, Minimalist, Bold, Elegant, Playful
- **Color Scheme**: Brand, Vibrant, Muted, Monochrome
- **Content Selection**: Choose specific products, services, value props

### 📊 Data Integration
- Fetches business info from port 3000
- Gets top 2 signals from TrendSense
- Gets top trend cluster (highest momentum + strength)
- Combines everything into optimized prompt

### 💾 History Management
- Saves all generated creatives
- Stores in public/creatives folder
- Maintains history in localStorage
- Download and delete options

## How It Works

### Step 1: Data Collection

**From Port 3000 (Business API):**
```
- Business name
- Industry
- Products (selected)
- Services (selected)
- Value propositions (selected)
```

**From Port 8000 (TrendSense):**
```
- Top 2 signals (highest strength)
- Top 1 trend cluster (highest momentum + strength)
- Keywords from signals and trends
```

### Step 2: Prompt Generation

The system auto-generates a detailed prompt:

```
Create a [style] [ad_type] advertisement with [color_scheme].
Business: [name], [industry] industry.
Featured products: [selected products with descriptions].
Featured services: [selected services with descriptions].
Key selling points: [selected value props].
Trending market themes: [trend keywords] (momentum: X%).
Market signals: [signal keywords].
High quality, professional photography style, suitable for social media.
Include clear focal point, balanced composition, strong visual hierarchy.
No text or typography - pure visual content only.
```

### Step 3: Image Generation

**API Call to localhost:1234:**
```json
POST http://localhost:1234/v1/images/generations
{
  "model": "flux-turbo",
  "prompt": "[auto-generated prompt]",
  "n": 1,
  "size": "1024x1024",
  "response_format": "url"
}
```

### Step 4: Save & Display

1. Download image from AI model
2. Save to `public/creatives/creative_{businessId}_{timestamp}.png`
3. Display in UI
4. Add to history
5. Store in localStorage

## Usage

### Access the Page

```
URL: /dashboard/43/creative
```

### Generate an Ad

1. **Select Ad Type**: Product, Service, Brand, or Promotional
2. **Choose Style**: Modern, Minimalist, Bold, Elegant, or Playful
3. **Pick Colors**: Brand, Vibrant, Muted, or Monochrome
4. **Select Content**:
   - Click products to include
   - Click services to include
   - Click value props to include
5. **Click "Generate Advertisement"**
6. **Wait** (~10-30 seconds depending on AI model)
7. **View Result** and download

### Example Configuration

**E-commerce Business:**
```
Ad Type: Product
Style: Modern
Colors: Vibrant
Products: "Organic Cotton T-Shirt", "Bamboo Socks"
Services: None
Value Props: "Sustainable", "Eco-Friendly"
```

**Generated Prompt:**
```
Create a sleek, contemporary, clean lines, professional product advertisement 
with bright, saturated colors, high contrast. Business: Eco Fashion Store, 
E-commerce industry. Featured products: Organic Cotton T-Shirt (Made from 100% 
organic cotton...), Bamboo Socks (Sustainable bamboo fiber...). Key selling 
points: Sustainable, Eco-Friendly. Trending market themes: sustainable fashion, 
organic textiles (momentum: 85%). Market signals: eco-friendly, sustainable. 
High quality, professional photography style, suitable for social media and 
digital advertising. Include clear focal point, balanced composition, and strong 
visual hierarchy. No text or typography in the image - pure visual content only.
```

## AI Model Setup

### Requirements

1. **LM Studio** or similar running on localhost:1234
2. **Model**: flux-turbo or compatible image generation model
3. **API Endpoint**: `/v1/images/generations`

### Start the Model

```bash
# Using LM Studio
1. Open LM Studio
2. Load flux-turbo model
3. Start server on port 1234
4. Verify: http://localhost:1234/v1/models
```

### Test Connection

```bash
curl http://localhost:1234/v1/images/generations \
  -H "Content-Type: application/json" \
  -d '{
    "model": "flux-turbo",
    "prompt": "A professional product photo",
    "n": 1,
    "size": "1024x1024"
  }'
```

## File Structure

```
lib/
  creative-generator.ts       # Core generation logic
  
app/
  api/
    save-creative/
      route.ts                # Image saving API
  dashboard/
    [businessId]/
      creative/
        page.tsx              # Main UI page

public/
  creatives/                  # Generated images stored here
    creative_43_1234567890.png
    creative_43_1234567891.png
```

## Data Flow

```
User Clicks Generate
    ↓
Fetch Business Data (port 3000)
    ↓
Fetch Top Signals (port 8000)
    ↓
Fetch Top Trend (port 8000)
    ↓
Generate Detailed Prompt
    ↓
Send to AI Model (localhost:1234)
    ↓
Receive Image URL
    ↓
Download Image
    ↓
Save to public/creatives/
    ↓
Display in UI
    ↓
Add to History
    ↓
Store in localStorage
```

## Prompt Engineering

### Components

1. **Style Description** (20%)
   - Visual style keywords
   - Color scheme details

2. **Business Context** (15%)
   - Business name
   - Industry

3. **Selected Content** (30%)
   - Products with descriptions
   - Services with descriptions
   - Value propositions

4. **Market Intelligence** (20%)
   - Trend keywords
   - Signal keywords
   - Momentum scores

5. **Technical Requirements** (15%)
   - Quality specifications
   - Composition guidelines
   - Format requirements

### Example Prompts

**Product Ad - Modern Style:**
```
Create a sleek, contemporary, clean lines, professional product advertisement 
with brand colors, consistent identity. Business: Tech Store, Electronics industry. 
Featured products: Wireless Headphones (Premium sound quality...). Trending market 
themes: wireless audio, premium tech (momentum: 78%). High quality, professional 
photography style. Clear focal point, balanced composition. No text.
```

**Service Ad - Elegant Style:**
```
Create a sophisticated, refined, luxurious, premium service advertisement with 
soft, pastel tones, subtle palette. Business: Spa Wellness, Health industry. 
Featured services: Massage Therapy (Relaxing full-body...). Key selling points: 
Luxury Experience, Expert Therapists. Market signals: wellness, self-care. 
Professional photography style. No text.
```

## History Management

### Storage

- **Location**: localStorage
- **Key**: `creative_history_{businessId}`
- **Format**: JSON array
- **Limit**: 50 most recent creatives

### Structure

```typescript
{
  id: "creative_1234567890_abc123",
  businessId: "43",
  prompt: "Create a modern...",
  imageUrl: "/creatives/creative_43_1234567890.png",
  options: {
    selectedProducts: ["Product A"],
    selectedServices: [],
    selectedValueProps: ["Quality"],
    adType: "product",
    style: "modern",
    colorScheme: "vibrant"
  },
  createdAt: "2025-12-09T10:30:00.000Z"
}
```

### Operations

```typescript
// Get history
const history = getCreativeHistory("43");

// Save new creative
const creative = saveCreativeHistory({
  businessId: "43",
  prompt: "...",
  imageUrl: "/creatives/...",
  options: {...}
});

// Delete creative
deleteCreative("43", "creative_1234567890_abc123");
```

## Troubleshooting

### AI Model Not Responding

**Error**: "Failed to generate image"

**Solutions**:
1. Check if LM Studio is running
2. Verify port 1234 is accessible
3. Test with curl command
4. Check model is loaded

### Image Not Saving

**Error**: "Failed to save image"

**Solutions**:
1. Check `public/creatives/` folder exists
2. Verify write permissions
3. Check disk space
4. Review API route logs

### No Trends/Signals

**Behavior**: Prompt doesn't include market intelligence

**Solutions**:
1. Sync business data first
2. Trigger TrendSense analysis
3. Wait for clustering to complete
4. Refresh and try again

### Poor Quality Results

**Issue**: Generated images don't match expectations

**Solutions**:
1. Select more specific products/services
2. Choose appropriate style
3. Add value propositions
4. Try different ad types
5. Regenerate with different options

## Best Practices

### 1. Select Relevant Content
✅ Choose 1-3 products max
✅ Pick services that complement
✅ Include 2-3 value props
❌ Don't select everything

### 2. Match Style to Brand
✅ Modern for tech/startups
✅ Elegant for luxury/premium
✅ Bold for youth/energy
✅ Minimalist for simplicity
❌ Don't mix conflicting styles

### 3. Use Market Intelligence
✅ Sync data before generating
✅ Trigger analysis regularly
✅ Let trends influence creative
❌ Don't ignore market signals

### 4. Iterate and Refine
✅ Generate multiple versions
✅ Try different combinations
✅ Save best results
❌ Don't settle for first result

## API Reference

### Generate Prompt

```typescript
const prompt = await generateAdPrompt(business, options);
```

### Generate Image

```typescript
const result = await generateAdImage(prompt, businessId);
// Returns: { success: boolean, imageUrl?: string, error?: string }
```

### Save to History

```typescript
const creative = saveCreativeHistory({
  businessId,
  prompt,
  imageUrl,
  options
});
```

### Get History

```typescript
const history = getCreativeHistory(businessId);
```

### Delete Creative

```typescript
deleteCreative(businessId, creativeId);
```

## Summary

✅ **Fully automated** - No manual prompt writing
✅ **Data-driven** - Uses business + market data
✅ **Customizable** - Multiple style options
✅ **History tracking** - Saves all creatives
✅ **Easy to use** - One-click generation
✅ **Professional results** - AI-powered quality

Ready to generate amazing ads for your business! 🎨✨
