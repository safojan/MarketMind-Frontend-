#!/bin/bash

echo "🔍 Checking Backend API Connection..."
echo ""

API_URL="http://localhost:5500"

# Check if backend is running
echo "Testing: $API_URL/health"
if curl -s "$API_URL/health" > /dev/null 2>&1; then
    echo "✅ Backend is running!"
    echo ""
    echo "Response:"
    curl -s "$API_URL/health" | jq '.' 2>/dev/null || curl -s "$API_URL/health"
    echo ""
    echo ""
    echo "✅ You can now start the frontend with: pnpm dev"
    echo "📍 Frontend will be available at: http://localhost:3000"
    echo "🧪 Test page will be at: http://localhost:3000/api-test"
else
    echo "❌ Backend is NOT running!"
    echo ""
    echo "Please start your backend server first:"
    echo "  cd /path/to/backend"
    echo "  npm start"
    echo ""
    echo "Expected backend URL: $API_URL"
    exit 1
fi
