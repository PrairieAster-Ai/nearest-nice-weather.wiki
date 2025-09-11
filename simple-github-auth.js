#!/usr/bin/env node

const { chromium } = require('playwright');

async function simpleGitHubAuth() {
  const deviceCode = '6BF7-D8A6';
  
  console.log('Opening GitHub device login with device code:', deviceCode);
  
  const browser = await chromium.launch({ 
    headless: false,
    slowMo: 2000
  });
  
  try {
    const page = await browser.newPage();
    
    // Navigate directly to the device page
    console.log('Navigating to GitHub device login...');
    await page.goto('https://github.com/login/device');
    
    // Wait for page load
    await page.waitForTimeout(3000);
    
    // Take screenshot to see current state
    await page.screenshot({ path: 'device-page-before.png' });
    console.log('Initial page screenshot: device-page-before.png');
    
    // Try to find any text input field
    const inputs = await page.locator('input').all();
    console.log(`Found ${inputs.length} input fields`);
    
    for (let i = 0; i < inputs.length; i++) {
      const input = inputs[i];
      const type = await input.getAttribute('type');
      const name = await input.getAttribute('name');
      const id = await input.getAttribute('id');
      const placeholder = await input.getAttribute('placeholder');
      
      console.log(`Input ${i}: type="${type}", name="${name}", id="${id}", placeholder="${placeholder}"`);
      
      // If this looks like a code input, fill it
      if (type === 'text' || name === 'user_code' || id === 'device_code' || 
          (placeholder && placeholder.toLowerCase().includes('code'))) {
        console.log(`Filling input ${i} with device code...`);
        await input.fill(deviceCode);
        await page.waitForTimeout(1000);
        break;
      }
    }
    
    // Look for submit button
    const buttons = await page.locator('button, input[type="submit"]').all();
    console.log(`Found ${buttons.length} buttons`);
    
    for (let i = 0; i < buttons.length; i++) {
      const button = buttons[i];
      const text = await button.textContent();
      const type = await button.getAttribute('type');
      const value = await button.getAttribute('value');
      
      console.log(`Button ${i}: text="${text}", type="${type}", value="${value}"`);
      
      if (text?.toLowerCase().includes('continue') || 
          text?.toLowerCase().includes('verify') ||
          text?.toLowerCase().includes('submit') ||
          type === 'submit') {
        console.log(`Clicking button ${i}...`);
        await button.click();
        await page.waitForTimeout(2000);
        break;
      }
    }
    
    // Take final screenshot
    await page.screenshot({ path: 'device-page-after.png' });
    console.log('Final page screenshot: device-page-after.png');
    
    console.log('Current URL after submission:', page.url());
    
    // Wait for user to complete authorization
    console.log('Waiting 30 seconds for manual authorization if needed...');
    await page.waitForTimeout(30000);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
}

simpleGitHubAuth().catch(console.error);