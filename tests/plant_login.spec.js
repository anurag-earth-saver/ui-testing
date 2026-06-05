import { test, expect } from './fixtures';

test('Plant Login and Logout Flow', async ({ page, credentials }) => {
  // Navigate to login page
  await page.goto('http://sustainos-carbonos.carboncrunch.in/login');
  await page.waitForURL('**/login', { timeout: 5000 });
  
  // Fill login credentials
  await page.getByRole('textbox', { name: 'Enter username' }).fill(credentials.username);
  await page.getByRole('textbox', { name: 'ORG-XXXX' }).fill(credentials.orgId);
  await page.getByRole('textbox', { name: '••••••••' }).fill(credentials.password);
  
  // Click login button
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL('**/org/dashboard', { timeout: 10000 });
  await page.waitForLoadState('networkidle');
  
  // Logout
  await page.getByRole('button', { name: 'Logout' }).click();
  await page.waitForURL('**/login', { timeout: 5000 });
});