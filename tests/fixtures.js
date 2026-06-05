import { test as base } from '@playwright/test';

export const test = base.extend({
  credentials: async ({}, use) => {
    // Get credentials from environment variables
    const credentials = {
      username: process.env.TEST_USERNAME || 'orgadmin3',
      orgId: process.env.TEST_ORG_ID || '6a22ade448eb4cf2c60bb6f8',
      password: process.env.TEST_PASSWORD || 'Anurag@123',
    };
    
    await use(credentials);
  },

  dataManagerCredentials: async ({}, use) => {
    // Get data manager credentials from environment variables
    const credentials = {
      username: process.env.DATA_MANAGER_USERNAME || 'anurag_gupta',
      orgId: process.env.DATA_MANAGER_ORG_ID || '6a22ad8c48eb4cf2c60bb6e2',
      password: process.env.DATA_MANAGER_PASSWORD || 'Anurag_gupta0',
    };
    
    await use(credentials);
  },
});

export { expect } from '@playwright/test';
