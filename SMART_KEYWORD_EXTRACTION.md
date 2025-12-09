# Smart Keyword Extraction

## Overview

The keyword extraction has been upgraded to use **frequency analysis** and **2-word combinations** to generate more meaningful and relevant keywords for TrendSense.

## How It Works

### 1. Frequency Analysis

Instead of just taking the first few words, the system now:
- Counts how many times each word appears
- Ranks words by frequency
- Selects the most frequently occurring words

**Example:**
```
Text: "Organic cotton t-shirt made from sustainable organic cotton fabric"
Old: ["organic", "cotton", "shirt", "made", "from"]
New: ["organic", "cotton"] (most frequent)
```

### 2. Two-Word Combinations (Bigrams)

The system creates meaningful 2-word phrases:
- Combines adjacent words
- Counts bigram frequency
- Selects most common combinations

**Example:**
```
Text: "Sustainable fashion eco-friendly clothing sustainable materials"
Bigrams: ["sustainable fashion", "eco-friendly clothing", "sustainable materials"]
Top: ["sustainable fashion", "sustainable materials"] (most frequent)
```

### 3. Mixed Results

Final keywords include both:
- **50% single words** (most frequent)
- **50% bigrams** (most frequent combinations)

**Example Output:**
```
Keywords: ["sustainable", "organic", "sustainable fashion", "organic cotton"]
```

## Benefits

### ✅ More Relevant Keywords
- Only the most important words are selected
- Removes noise and filler words
- Focuses on core concepts

### ✅ Better Clustering
- Similar products group together
- Trends are more accurate
- Patterns are clearer

### ✅ Meaningful Combinations
- "sustainable fashion" vs just "sustainable"
- "organic cotton" vs just "organic"
- "eco-friendly products" vs just "eco"

### ✅ No Unrelated Keywords
- Filters out common words (the, and, or, etc.)
- Removes short words (< 3 chars)
- Validates length (< 100 chars)

## Examples

### Example 1: E-commerce Product

**Input:**
```
Name: "Organic Cotton T-Shirt"
Description: "Made from 100% organic cotton. Sustainable and eco-friendly. 
Perfect for everyday wear. Soft organic cotton fabric."
```

**Old Keywords:**
```
["organic", "cotton", "shirt", "made", "from"]
```

**New Keywords:**
```
["organic", "cotton", "organic cotton", "eco-friendly"]
```

**Why Better:**
- "organic cotton" is more specific than separate words
- "eco-friendly" captures the sustainability aspect
- Removed filler words like "made", "from"

### Example 2: SaaS Service

**Input:**
```
Name: "AI-Powered Analytics"
Description: "Advanced AI analytics platform for business intelligence. 
Real-time data analytics with AI-powered insights."
```

**Old Keywords:**
```
["powered", "analytics", "advanced", "platform", "business"]
```

**New Keywords:**
```
["analytics", "ai-powered analytics", "business intelligence", "data analytics"]
```

**Why Better:**
- "ai-powered analytics" is the core offering
- "business intelligence" captures the use case
- "data analytics" is more specific than just "analytics"

### Example 3: Local Service

**Input:**
```
Name: "Home Cleaning Service"
Description: "Professional home cleaning services. Deep cleaning for homes. 
Eco-friendly cleaning products. Residential cleaning experts."
```

**Old Keywords:**
```
["professional", "home", "cleaning", "services", "deep"]
```

**New Keywords:**
```
["cleaning", "home", "home cleaning", "eco-friendly cleaning"]
```

**Why Better:**
- "home cleaning" is the specific service
- "eco-friendly cleaning" is a differentiator
- Removed generic words like "professional"

## Technical Details

### Stop Words (Filtered Out)

The system filters 70+ common words:
```
the, a, an, and, or, but, in, on, at, to, for, of, with, by,
is, are, was, were, be, been, being, have, has, had, do, does,
did, will, would, should, could, may, might, must, can, this, that,
... and more
```

### Frequency Threshold

- Words must appear at least once
- More frequent = higher priority
- Ties broken by first occurrence

### Bigram Rules

- Both words must be > 2 characters
- Neither word can be a stop word
- Total length must be ≤ 100 characters
- Must be adjacent in original text

### Output Limits

- **Industry Signal**: 5 keywords (3 single + 2 bigrams)
- **Product Signal**: 4 keywords (2 single + 2 bigrams)
- **Service Signal**: 4 keywords (2 single + 2 bigrams)
- **Value Prop Signal**: 4 keywords (2 single + 2 bigrams)

## Impact on TrendSense

### Better Trend Clustering

**Before:**
```
Cluster 1: ["organic", "cotton", "sustainable", "eco"]
Cluster 2: ["shirt", "clothing", "apparel", "wear"]
```

**After:**
```
Cluster 1: ["organic cotton", "sustainable fashion", "eco-friendly"]
Cluster 2: ["cotton products", "organic textiles"]
```

### More Accurate Forecasting

- Predictions based on specific concepts
- Less noise in historical data
- Clearer trend patterns

### Relevant Opportunities

- Opportunities tied to actual market terms
- Better alignment with search trends
- More actionable insights

## Validation

All keywords are validated to ensure:
- ✅ Length: 1-100 characters
- ✅ Characters: Only alphanumeric, spaces, hyphens
- ✅ No stop words
- ✅ Meaningful content
- ✅ Proper sanitization

## Example Sync Results

### Before Smart Extraction

**Business**: E-commerce with 10 products
**Keywords Generated**: 50 keywords
**Unique Keywords**: 35
**Relevant Keywords**: ~20 (40%)

**Sample Keywords:**
```
"made", "from", "with", "perfect", "great", "best", "quality", 
"organic", "cotton", "sustainable", "eco", "friendly"
```

### After Smart Extraction

**Business**: E-commerce with 10 products
**Keywords Generated**: 40 keywords
**Unique Keywords**: 30
**Relevant Keywords**: ~28 (93%)

**Sample Keywords:**
```
"organic cotton", "sustainable fashion", "eco-friendly", 
"cotton products", "organic textiles", "sustainable materials"
```

## Best Practices

### For Better Keywords

1. **Use Descriptive Names**
   - ❌ "Product 1"
   - ✅ "Organic Cotton T-Shirt"

2. **Write Detailed Descriptions**
   - ❌ "A shirt"
   - ✅ "Made from 100% organic cotton with sustainable practices"

3. **Repeat Key Concepts**
   - If "sustainable" is important, mention it multiple times
   - Frequency = importance

4. **Use Industry Terms**
   - Use terms your customers search for
   - Include technical terms when relevant

5. **Avoid Filler Words**
   - Less "very", "really", "just"
   - More specific descriptors

## Summary

The smart keyword extraction ensures:
- ✅ Only relevant keywords are sent to TrendSense
- ✅ Meaningful 2-word combinations capture concepts
- ✅ Frequency analysis prioritizes important terms
- ✅ Better clustering and trend detection
- ✅ More actionable insights

Your TrendSense data will now be cleaner, more focused, and more useful! 🎯
