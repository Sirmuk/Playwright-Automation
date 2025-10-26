import { test, expect } from '@playwright/test';
test('demo login', async ({ page }) => {
    await page.goto('https://demo.applitools.com/');
    //await page.pause()
    await page.locator('[placeholder="Enter your username"]').fill('demo')
    await page.getByRole('textbox', { name: 'Enter your password' }). fill('demo')
    await page.getByRole('link', { name: 'Sign in' }).click()

})