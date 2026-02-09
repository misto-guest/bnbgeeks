#!/bin/bash
# BNBGeeks Vercel Deployment - Playwright Automation Script

set -e

PROJECT_DIR="/Users/northsea/clawd-dmitry/bnbgeeks"
cd "$PROJECT_DIR"

echo "🚀 BNBGeeks Vercel Deployment Automation"
echo "========================================"
echo ""

# Check if project exists
if [ ! -d "$PROJECT_DIR" ]; then
    echo "❌ Error: Project directory not found: $PROJECT_DIR"
    exit 1
fi

echo "✅ Project found: $PROJECT_DIR"
echo ""

# Method 1: Try Vercel Git Integration (Fully Automated)
echo "📋 Method 1: Git Integration (Recommended)"
echo "----------------------------------------------"
echo ""

# Check if git repo exists
if [ -d ".git" ]; then
    echo "✅ Git repository detected"

    # Check current branch
    CURRENT_BRANCH=$(git branch --show-current)
    echo "📍 Current branch: $CURRENT_BRANCH"

    # Check if there are uncommitted changes
    if [ -n "$(git status --porcelain)" ]; then
        echo "⚠️  Uncommitted changes detected"
        echo "📝 Committing changes..."
        git add .
        git commit -m "Design improvements and accessibility enhancements"
        echo "✅ Changes committed"
    else
        echo "✅ No uncommitted changes"
    fi

    echo ""
    echo "🌐 To deploy via Git Integration:"
    echo "   1. Push this repository to GitHub"
    echo "   2. Import in Vercel dashboard"
    echo "   3. Automatic deployments on future pushes"
    echo ""
    read -p "❓ Do you want to push to GitHub now? (y/n): " push_to_github

    if [ "$push_to_github" = "y" ]; then
        echo ""
        echo "📤 Pushing to GitHub..."
        git remote -v | grep origin || git remote add origin https://github.com/Misto123/bnbgeeks.git
        git push -u origin "$CURRENT_BRANCH" || git push
        echo "✅ Pushed to GitHub"
        echo ""
        echo "🎯 Next: Import in Vercel dashboard"
        echo "   1. Go to: https://vercel.com/new"
        echo "   2. Select GitHub repository: Misto123/bnbgeeks"
        echo "   3. Click 'Deploy'"
    fi

else
    echo "❌ Not a git repository"
    echo "💡 Initialize git first: git init"
fi

echo ""
echo ""

# Method 2: Vercel CLI with Token (Non-Interactive)
echo "📋 Method 2: Vercel CLI with Token"
echo "-------------------------------------"
echo ""

# Check for Vercel token
if [ -n "$VERCEL_TOKEN" ]; then
    echo "✅ Vercel token found in environment"
    echo "🚀 Deploying with token..."
    vercel --prod --token "$VERCEL_TOKEN"
    echo "✅ Deployment complete"
else
    echo "⚠️  No Vercel token found"
    echo ""
    echo "💡 Get a token at: https://vercel.com/account/tokens"
    echo "   Then run: export VERCEL_TOKEN=your_token_here"
    echo "   Then run: vercel --prod --token \$VERCEL_TOKEN"
fi

echo ""
echo ""

# Method 3: Interactive CLI (Manual)
echo "📋 Method 3: Interactive CLI"
echo "-----------------------------"
echo ""
echo "If the above methods don't work, run manually:"
echo ""
echo "  cd $PROJECT_DIR"
echo "  vercel login"
echo "  vercel --prod"
echo ""

echo "========================================"
echo "✅ Deployment guide complete"
echo ""
echo "📚 For automated browser-based deployment:"
echo "   Run: ./deploy-playwright.sh"
echo ""
