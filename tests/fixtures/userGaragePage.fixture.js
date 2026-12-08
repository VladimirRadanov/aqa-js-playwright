import { test as base } from '@playwright/test';
import { GaragePage } from '../../src/pages/GaragePage.spec';

export const test = base.extend({
  userGaragePage: async ({ page }, use) => {
    const userGaragePage = new GaragePage(page);
    await userGaragePage.open();
    await userGaragePage.getProfileSideMenuButton().click();
    await use(userGaragePage);
  },
});

export { expect } from '@playwright/test';
