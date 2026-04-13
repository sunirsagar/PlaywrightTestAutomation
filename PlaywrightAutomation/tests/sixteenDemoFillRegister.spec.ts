import {expect, test} from '@playwright/test';


test.describe.serial('Login Logout test suite', {tag:'@smoke'},()=>{
    let page:any;
    test.beforeAll('launch an application', async({browser})=>{
        const context=await browser.newContext();
        page=await context.newPage();
        await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F');
    });

    test('validating register user in nopcommerce', async () => {   
        await page.locator('#gender-male').click();
        await page.locator('#FirstName').fill('Test');
        await page.locator('#LastName').fill('User');
        await page.locator('#Email').fill('testuser@example.com');
        await page.locator('#Company').fill('Test Company');
        await page.locator('#Password').fill('Test@1234');
        await page.locator('#ConfirmPassword').fill('Test@1234');
        await page.locator('#register-button').click();
        await page.pause();
    });

    
});