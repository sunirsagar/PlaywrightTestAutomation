import {expect, test} from '@playwright/test'

test('Login to Playwright Dev', async({page})=>{

    await page.goto("https://playwright.dev/");
    await expect(page).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");
    await page.pause

})

test("Validate Get started link",async({page})=>{
    await page.goto("https://playwright.dev/");
    // await page.locator('.getStarted_Sjon').click;
    await page.getByRole('link',{name:'Get started'}).click;
    await expect(page.getByRole('link',{name:'Installation'})).toBeVisible;
    await page.pause;

})
