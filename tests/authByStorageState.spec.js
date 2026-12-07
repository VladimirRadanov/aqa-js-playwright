import { expect, test } from './fixtures/userGaragePage.fixture';
import { RegistrationPage } from '../src/pages/RegistrationPage.spec';

const authFile = 'playwright/.auth/user.json';

test('authenticate and save authentication state', async ({ page }) => {
  const registrationPage = new RegistrationPage(page);
    await registrationPage.open();
    await registrationPage.openSignInForm();
    await registrationPage.getSignInEmailField().fill("user1796579956874@example.com");
    await registrationPage.getSignInPasswordField().fill("Password1");
    await registrationPage.getLoginButton().click();
    await expect(page).toHaveURL(/\/panel\/garage/);
    await registrationPage.getMyProfileButton().click();
  
    await page.context().storageState({ path: authFile });
});

test.describe('saved authentication state', () => {
  test.use({ storageState: authFile });

  test('use saved authentication state', async ({ userGaragePage }) => {
    await expect(userGaragePage.page).toHaveURL(/\/panel\/garage/);
    await expect(
      userGaragePage.page.getByRole('button', { name: 'Logout' }),
    ).toBeVisible();
  });
});