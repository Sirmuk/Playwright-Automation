import { test, expect } from '@playwright/test';
test("selector demo" , async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.pause()
    //using any property
    await page.click('id=user-name')
    await page.locator('id=user-name').fill('Sam')
    await page.locator('[id="user-name"]').fill('Sam')

    // using css locator
    //#login-button
    await page.locator('#login-button').click()

    // using xpath locator
    await page.locator('//input[@name="password"]').fill('Sam')
    await page.locator('xpath=//input[@name="password"]').fill("ssdgh")

    // using text locator
    await page.locator('text=Login').click()



    
})