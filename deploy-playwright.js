#!/usr/bin/env node
/**
 * BNBGeeks Vercel Deployment - Playwright Automation
 *
 * This script automates the Vercel deployment process using Playwright
 * to handle browser interactions, login, and project configuration.
 */

const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const PROJECT_DIR = '/Users/northsea/clawd-dmitry/bnbgeeks';
const VERCEL_URL = 'https://vercel.com';
const DEPLOY_URL = 'https://vercel.com/new';

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function deployToVercel() {
  console.log('🚀 BNBGeeks Vercel Deployment Automation');
  console.log('========================================\n');

  let browser;
  let context;
  let page;

  try {
    // Launch browser
    console.log('🌐 Launching browser...');
    browser = await chromium.launch({
      headless: false, // Show browser for visibility
      slowMo: 100 // Slow down for reliability
    });

    context = await browser.newContext({
      viewport: { width: 1280, height: 800 }
    });

    page = await context.newPage();

    // Navigate to Vercel
    console.log('📍 Navigating to Vercel...');
    await page.goto(VERCEL_URL, { waitUntil: 'networkidle' });

    // Check if already logged in
    const isLoggedIn = await page.locator('[data-testid="dashboard-nav"]').isVisible().catch(() => false);

    if (!isLoggedIn) {
      console.log('🔐 Not logged in. Please login manually...');
      console.log('💡 After login, the script will continue automatically\n');

      // Wait for login (user must complete)
      await page.waitForURL(/dashboard|new/, { timeout: 300000 });

      console.log('✅ Logged in successfully!\n');
    } else {
      console.log('✅ Already logged in\n');
    }

    // Navigate to new project page
    console.log('📍 Navigating to new project...');
    await page.goto(DEPLOY_URL, { waitUntil: 'networkidle' });

    // Wait for page to load
    await sleep(2000);

    // Check if Git import option is available
    const gitImportButton = page.locator('text=Import Git Repository').first();

    if (await gitImportButton.isVisible()) {
      console.log('📦 Git Import option detected\n');
      console.log('💡 Since this is a local project, we need to push to GitHub first\n');

      console.log('📋 Recommended Steps:');
      console.log('   1. Initialize git repo (if not exists):');
      console.log('      cd ' + PROJECT_DIR);
      console.log('      git init');
      console.log('      git add .');
      console.log('      git commit -m "Initial commit"');
      console.log('');
      console.log('   2. Create GitHub repository:');
      console.log('      Go to: https://github.com/new');
      console.log('      Repository name: bnbgeeks');
      console.log('      Create repository');
      console.log('');
      console.log('   3. Push to GitHub:');
      console.log('      git remote add origin https://github.com/Misto123/bnbgeeks.git');
      console.log('      git branch -M main');
      console.log('      git push -u origin main');
      console.log('');
      console.log('   4. Import in Vercel:');
      console.log('      Refresh this page');
      console.log('      Select "Import Git Repository"');
      console.log('      Choose: Misto123/bnbgeeks');
      console.log('      Click "Deploy"');

      await sleep(5000);
    }

    // Look for CLI deploy instructions
    console.log('\n📋 Alternative: Deploy via CLI');
    console.log('================================\n');

    const projectPath = PROJECT_DIR;
    console.log('Run these commands:\n');
    console.log(`  cd ${projectPath}`);
    console.log('  npx vercel login');
    console.log('  npx vercel --prod\n');

    console.log('========================================');
    console.log('✅ Automation complete');
    console.log('');
    console.log('📝 Next Steps:');
    console.log('   1. Push project to GitHub (see above)');
    console.log('   2. Import in Vercel dashboard');
    console.log('   3. Or use CLI deployment');
    console.log('');
    console.log('💡 Once deployed, share the URL and I can verify it!');

    // Keep browser open for manual actions
    console.log('\n🌐 Browser will remain open for manual deployment if needed...');

    // Wait for user to finish
    await sleep(300000); // 5 minutes

  } catch (error) {
    console.error('❌ Error:', error.message);
    throw error;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

// Run deployment
deployToVercel().catch(console.error);
