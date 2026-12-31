import { test,expect } from '../../src/fixtures/base';
import { LoginPage } from '../../src/pages/LoginPage';

test.describe('Authentication', () => {
  test('standard user login flow @smoke @critical', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();

    const inventoryPage = await loginPage.loginAs({
      username: requireEnv('SAUCEDEMO_STANDARD_USERNAME'),
      password: requireEnv('SAUCEDEMO_STANDARD_PASSWORD'),
    });
    await expect(inventoryPage.pageTitle).toBeVisible();
    await expect(inventoryPage.cartLink).toBeVisible();
  });
});

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}
