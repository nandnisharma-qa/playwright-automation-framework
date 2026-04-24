



const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');

test.describe('Login Functionality', () => {

  test('Verify user can login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Navigate to Login page
    await loginPage.goto('https://demoqa.com/login');

    // Perform login action
    await loginPage.login('nandinisharma', 'Nandni@20');

    // Validate successful navigation to profile page
    await expect(page).toHaveURL(/profile/);

    // Validate logged-in username
    const username = await loginPage.getLoggedInUsername();
    await expect(username).toContain('nandinisharma');

    // Validate logout button is visible
    await expect(await loginPage.isLogoutVisible()).toBeTruthy();
  });

});