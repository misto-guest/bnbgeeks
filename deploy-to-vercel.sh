#!/bin/bash

# BNBGeeks Vercel Production Deployment Script
# This script will deploy your project to Vercel production

set -e  # Exit on error

echo "🚀 BNBGeeks Production Deployment to Vercel"
echo "==========================================="
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

echo "✅ Found package.json in current directory"
echo ""

# Step 1: Login to Vercel
echo "📝 Step 1: Vercel Authentication"
echo "--------------------------------"
echo "If you're not already logged in, you'll need to authenticate:"
echo ""
vercel login
echo ""

# Step 2: Deploy to production
echo "🚀 Step 2: Deploying to Production"
echo "----------------------------------"
echo "This will build and deploy your project to Vercel production..."
echo ""

# Deploy with production flag
DEPLOY_OUTPUT=$(vercel --prod 2>&1)

# Capture the exit code
DEPLOY_EXIT_CODE=$?

echo "$DEPLOY_OUTPUT"
echo ""

# Check if deployment was successful
if [ $DEPLOY_EXIT_CODE -eq 0 ]; then
    echo "✅ Deployment successful!"
    echo ""
    
    # Extract and display the production URL
    # Vercel typically outputs the URL at the end
    PROD_URL=$(echo "$DEPLOY_OUTPUT" | grep -oE 'https://[^ ]+\.vercel\.app' | tail -1)
    
    if [ -n "$PROD_URL" ]; then
        echo "🌐 Production URL: $PROD_URL"
        echo ""
        echo "🧪 Testing the deployment..."
        
        # Test the URL (wait a few seconds for DNS to propagate)
        sleep 5
        
        HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$PROD_URL" || echo "000")
        
        if [ "$HTTP_CODE" = "200" ]; then
            echo "✅ Site is live and responding (HTTP 200)"
        else
            echo "⚠️  Site deployed but returned HTTP code: $HTTP_CODE"
            echo "   This might be normal if the site is still propagating."
        fi
    else
        echo "⚠️  Could not extract production URL from output"
        echo "   Please check your Vercel dashboard at: https://vercel.com/dashboard"
    fi
else
    echo "❌ Deployment failed with exit code: $DEPLOY_EXIT_CODE"
    echo ""
    echo "Please check the error messages above and try again."
    exit 1
fi

echo ""
echo "🎉 Deployment process complete!"
