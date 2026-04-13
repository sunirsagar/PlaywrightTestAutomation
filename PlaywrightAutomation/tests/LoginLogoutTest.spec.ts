import test from '@playwright/test'


test.describe.serial('Login Logout test',()=>{
    let page:any;
    test.beforeAll('Launch Application',async({browser})=>{
        const context = await browser.newContext();
        page= await context.newPage();
        await page.goto("");

    });

 test("validating values from Appliocation", async({})=>{
    await page.locator(login).click();

 })
 test("Logout from the application", async({})=>{
    await page.locator('ico.logout').click();
    expect(await page.locator('ico.login').isVisible()).toBeTruthy();

 })

 test.afterAll('Close the applciation',async({browser})=>{
    await page.close();

 });
})