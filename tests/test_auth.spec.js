// @ts-check
import { test, expect } from '@playwright/test';
import { appConfig } from '../testdata/environments.js';
import { AuthenticationPage } from '../pages/authPage.js';
import { authMessages } from '../testdata/loginData.js';
import { testUsers } from '../testdata/users.js';

test.describe('User Authentication Test Suite', () => {
  let authPage;

  test.beforeEach(async ({ page }) => {
    authPage = new AuthenticationPage(page);
    await page.goto(appConfig.baseLoginUrl);
  });

  test('Verify successful user authentication', async ({ page }) => {
    await authPage.performLogin(testUsers.validCredentials.username, testUsers.validCredentials.password);
    await expect(authPage.successfulAuthMessage).toHaveText(authMessages.loginSuccessText);
  });

  test('Verify username and password field labels are displayed correctly', async ({ page }) => {
    await expect(authPage.usernameLabel).toHaveText(authMessages.usernameFieldLabel);
    await expect(authPage.passwordLabel).toHaveText(authMessages.passwordFieldLabel);
  });

  test('Verify error message for invalid username', async ({ page }) => {
    await authPage.performLogin(testUsers.invalidUsername.username, testUsers.invalidUsername.password);
    await expect(authPage.invalidUsernameAlert).toHaveText(authMessages.wrongUsernameError);
  });

  test('Verify error message for invalid password', async ({ page }) => {
    await authPage.performLogin(testUsers.invalidPassword.username, testUsers.invalidPassword.password);
    await expect(authPage.invalidPasswordAlert).toHaveText(authMessages.wrongPasswordError);
  });
});


