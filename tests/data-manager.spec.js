import { test, expect } from './fixtures';

test('Data Manager Layer - Login and Logout', async ({ page, dataManagerCredentials }) => {
  // Navigate to login page
  await page.goto('http://sustainos-carbonos.carboncrunch.in/login');
  await page.waitForURL('**/login', { timeout: 5000 });
  
  // Fill login credentials for Data Manager
  await page.getByRole('textbox', { name: 'Enter username' }).fill(dataManagerCredentials.username);
  await page.getByRole('textbox', { name: 'ORG-XXXX' }).fill(dataManagerCredentials.orgId);
  await page.getByRole('textbox', { name: '••••••••' }).fill(dataManagerCredentials.password);
  
  // Click login button
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL('**/org/dashboard', { timeout: 10000 });
  await page.waitForLoadState('networkidle');
  
  // Logout
  await page.getByRole('button', { name: 'Logout' }).click();
  await page.waitForURL('**/login', { timeout: 5000 });
});
