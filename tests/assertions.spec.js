import { test, expect } from '@playwright/test';

test('assertions demo', async ({ page }) => {
    await page.goto('https://kitchen.applitools.com/');
    await page.pause()
    // Assertions
    // check element is present or not
    await expect(page.getByRole('heading', { name: 'The Kitchen' })).toBeVisible();

    // condition to check if the element is visible
    if (await page.$('heading', { name: 'The Kitchen' })) {
        console.log('element is present')
        await expect(page.getByRole('heading', { name: 'The Kitchen' })).click()
    }
    await expect(page).toHaveURL('https://kitchen.applitools.com/')

    await expect(page).toHaveScreenshot()

})