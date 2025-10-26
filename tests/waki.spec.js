import { test, expect } from '@playwright/test';
test('Waki', async ({ page }) => {
    await page.goto('https://www.kiwamitech.com/');
    
    //await page.getByRole('link', { name: 'Apply for our Bootcamp,' }).locator('div')

    await expect(page.getByRole('link', { name: 'Apply for our Bootcamp,' }).locator('div')).toBeVisible()

    //await page.pause()

    // assertions
   // await expect(page).toHaveTitle('Apply for our Bootcamp');

})