import { test, expect } from './fixtures';

test('Complete user flow - Login to Logout', async ({ page, credentials }) => {
  // Login page
  await page.goto('http://sustainos-carbonos.carboncrunch.in/login');
  await page.waitForURL('**/login', { timeout: 5000 });
  
  await page.getByRole('textbox', { name: 'Enter username' }).fill(credentials.username);
  await page.getByRole('textbox', { name: 'ORG-XXXX' }).fill(credentials.orgId);
  await page.getByRole('textbox', { name: '••••••••' }).fill(credentials.password);
  
  // Click login button
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL('**/org/dashboard', { timeout: 10000 });
  await page.waitForLoadState('networkidle');

  // Navigate to Organization Details
  await page.getByRole('button', { name: 'App Switcher' }).click();
  await page.getByRole('button', { name: 'Go to Sustain Dashboard' }).click();
  await page.getByRole('link', { name: 'Organization Details' }).click();
  
  // Save details
  await page.getByRole('button', { name: 'Save Details' }).click();
  
  // Navigate to other sections
  await page.getByRole('link', { name: 'Manage Users' }).click();
  await page.getByRole('link', { name: 'Settings' }).click();
  
  // Logout
  await page.getByRole('button', { name: 'Logout' }).click();
  await page.waitForURL('**/login', { timeout: 5000 });
});