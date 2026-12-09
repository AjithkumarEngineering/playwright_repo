import { test, expect } from '@playwright/test';
import { sauceLoginPage } from '../pages/sauceLogin.js';
import loginData from '../testData/logintestData.json';

const { validUsers, invalidLogins } = loginData;

test.describe('Sauce Demo - Login', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new sauceLoginPage(page);
    await loginPage.goto();
  });

  for (const { username, password } of validUsers) {
    test(`valid login: ${username}`, async ({ page }) => {
      await loginPage.Login(username, password);

      await expect(page).toHaveURL(/inventory\.html/);
    });
  }

  for (const { name, username, password, error } of invalidLogins) {
    test(`invalid login: ${name}`, async ({ page }) => {
      await loginPage.Login(username, password);

      await expect(loginPage.errorMessage).toHaveText(error);
      await expect(page).toHaveURL('https://www.saucedemo.com/');
    });
  }
});