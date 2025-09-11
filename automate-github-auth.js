#!/usr/bin/env node

const { chromium } = require('playwright');

async function automateGitHubAuth() {
  const deviceCode = 'B27F-9622';
  
  console.log('Starting GitHub device authentication automation...');
  
  // Launch browser
  const browser = await chromium.launch({ 
    headless: false, // Set to true for headless mode
    slowMo: 1000     // Slow down actions for visibility
  });
  
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    console.log('Navigating to GitHub device login page...');
    await page.goto('https://github.com/login/device');
    
    // Wait for the page to load
    await page.waitForLoadState('networkidle');
    
    console.log('Looking for device code input field...');
    console.log('Current URL:', page.url());
    
    // Take a screenshot to see what we're working with
    await page.screenshot({ path: 'github-current-page.png' });
    console.log('Screenshot saved as github-current-page.png');
    
    // Try multiple selectors for the device code input field
    let codeInput = page.locator('input[name="user_code"]').first();
    if (await codeInput.count() === 0) {
      codeInput = page.locator('input#device_code').first();
    }
    if (await codeInput.count() === 0) {
      codeInput = page.locator('input[placeholder*="code" i]').first();
    }
    if (await codeInput.count() === 0) {
      codeInput = page.locator('input[aria-label*="code" i]').first();
    }
    if (await codeInput.count() === 0) {
      codeInput = page.locator('input[type="text"]').first();
    }
    
    if (await codeInput.count() > 0) {
      console.log('Found device code input field, entering code:', deviceCode);
      await codeInput.fill(deviceCode);
      
      // Look for submit button
      const submitButton = page.locator('button[type="submit"], input[type="submit"], button:has-text("Continue"), button:has-text("Verify")').first();
      
      if (await submitButton.count() > 0) {
        console.log('Found submit button, clicking...');
        await submitButton.click();
        
        // Wait for navigation or authorization page
        await page.waitForLoadState('networkidle');
        console.log('Submitted device code. Please complete authorization in the browser.');
        
        // Wait for potential authorization page
        await page.waitForTimeout(3000);
        
        // Check if we're on an authorization page
        if (page.url().includes('oauth') || await page.locator('text=Authorize').count() > 0) {
          console.log('Authorization page detected. Please review and authorize the application.');
          
          // Look for authorize button
          const authorizeButton = page.locator('button:has-text("Authorize"), input[value="Authorize"]').first();
          if (await authorizeButton.count() > 0) {
            console.log('Found authorize button. Clicking to complete authentication...');
            await authorizeButton.click();
            await page.waitForLoadState('networkidle');
          }
        }
        
        console.log('Authentication process completed. You can close the browser.');
        
        // Keep browser open for 10 seconds to see results
        await page.waitForTimeout(10000);
        
      } else {
        console.log('Could not find submit button. Please manually submit the code.');
        await page.waitForTimeout(30000); // Wait 30 seconds for manual action
      }
    } else {
      console.log('Could not find device code input field. Page structure might be different.');
      await page.screenshot({ path: 'github-device-page.png' });
      console.log('Screenshot saved as github-device-page.png');
      await page.waitForTimeout(30000); // Wait 30 seconds for manual action
    }
    
  } catch (error) {
    console.error('Error during automation:', error);
  } finally {
    await browser.close();
  }
}

// Run the automation
automateGitHubAuth().catch(console.error);