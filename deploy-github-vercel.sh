#!/bin/bash
# BNBGeeks Vercel Deployment - Browser Automation
# Uses browser control server to automate Vercel deployment

set -e

PROJECT_DIR="/Users/northsea/clawd-dmitry/bnbgeeks"
cd "$PROJECT_DIR"

echo "🚀 BNBGeeks Vercel Deployment Automation"
echo "========================================"
echo ""

# Step 1: Ensure git repo is ready
echo "📋 Step 1: Prepare Git Repository"
echo "-----------------------------------"

if [ ! -d ".git" ]; then
    echo "⚠️  Not a git repository. Initializing..."
    git init
    git add .
    git commit -m "Initial commit - BNBGeeks design improvements"
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository exists"
fi

# Check for remote
if ! git remote get-url origin >/dev/null 2>&1; then
    echo "⚠️  No git remote configured"
    echo ""
    echo "💡 To deploy to Vercel, you need to:"
    echo "   1. Create GitHub repo: https://github.com/new"
    echo "   2. Add remote: git remote add origin https://github.com/Misto123/bnbgeeks.git"
    echo "   3. Push: git push -u origin main"
    echo ""
    read -p "❓ Have you created the GitHub repo? (y/n): " repo_created

    if [ "$repo_created" = "y" ]; then
        git remote add origin https://github.com/Misto123/bnbgeeks.git
        echo "✅ Remote added"
    else
        echo "⚠️  Please create GitHub repo first, then run this script again"
        exit 1
    fi
fi

echo ""

# Step 2: Check if we need to push
echo "📋 Step 2: Push to GitHub"
echo "--------------------------"

CURRENT_BRANCH=$(git branch --show-current)
MAIN_BRANCH=$(git symbolic-ref refs/remotes/origin/HEAD 2>/dev/null | sed 's@^refs/remotes/origin/@@')

if [ -z "$MAIN_BRANCH" ]; then
    MAIN_BRANCH="main"
fi

echo "📍 Current branch: $CURRENT_BRANCH"
echo "📍 Main branch: $MAIN_BRANCH"

# Check if local is ahead of remote
if git rev-parse --abbrev-ref --symbolic-full-name @{u} >/dev/null 2>&1; then
    AHEAD_COMMITS=$(git rev-list --count @{u}..HEAD)
    if [ "$AHEAD_COMMITS" -gt 0 ]; then
        echo "📤 Pushing $AHEAD_COMMITS commit(s)..."
        git push -u origin "$CURRENT_BRANCH" || git push
        echo "✅ Pushed to GitHub"
    else
        echo "✅ Already up to date"
    fi
else
    echo "📤 First time push..."
    git branch -M "$MAIN_BRANCH" 2>/dev/null || true
    git push -u origin "$MAIN_BRANCH" || git push -u origin "$CURRENT_BRANCH"
    echo "✅ Pushed to GitHub"
fi

echo ""

# Step 3: Guide to Vercel deployment
echo "📋 Step 3: Deploy via Vercel"
echo "----------------------------"
echo ""

echo "✅ Project is now on GitHub!"
echo ""
echo "🌐 Automated Deployment Options:"
echo ""
echo "   Option 1 - Vercel Dashboard (Easiest):"
echo "   1. Open: https://vercel.com/new"
echo "   2. Click 'Import Git Repository'"
echo "   3. Select: Misto123/bnbgeeks"
echo "   4. Framework detected: Next.js"
echo "   5. Click 'Deploy'"
echo "   6. Wait ~2 minutes for build"
echo "   7. Get production URL"
echo ""
echo "   Option 2 - Vercel CLI:"
echo "   npx vercel login"
echo "   npx vercel --prod"
echo ""
echo "   Option 3 - GitHub Integration (Best):"
echo "   1. In Vercel dashboard, click 'Add GitHub'"
echo "   2. Authorize Vercel app"
echo "   3. Select bnbgeeks repository"
echo "   4. Auto-deploys on every push"
echo ""

echo "========================================"
echo "✅ Deployment preparation complete!"
echo ""
echo "📝 Your repo: https://github.com/Misto123/bnbgeeks"
echo ""
echo "💡 Once deployed, share the URL and I'll verify everything!"
echo ""

# Optional: Open Vercel new project page
if command -v open >/dev/null 2>&1; then
    read -p "❓ Open Vercel new project page? (y/n): " open_vercel
    if [ "$open_vercel" = "y" ]; then
        open "https://vercel.com/new"
        echo "✅ Opened in browser"
    fi
fi

echo ""
echo "🎯 Ready for deployment!"
echo ""
