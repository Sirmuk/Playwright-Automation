import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/Login.js'

test('Login', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.gotoLoginPage()
    await loginPage.enterUsername()
    await loginPage.enterPassword()
    await loginPage.clickLoginButton()

    await page.pause()

})