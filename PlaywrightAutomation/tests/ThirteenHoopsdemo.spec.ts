import {expect, test} from '@playwright/test'


test.describe.serial('Login Logout test',()=>{
   let page:any;
    test.beforeAll('Launch Application',async({browser})=>{
        const context = await browser.newContext();
        page= await context.newPage();
        await page.goto("https://demowebshop.tricentis.com/")
        await expect(page).toHaveTitle("Demo Web Shop")
    });

   test.beforeEach("Login to applciation",async({})=>{
    console.log("Before each block");
   });

   test("validate value from Computers Tab",async({})=>{
        await page.getByRole('link',{name:'Computers'}).first().click();
        await expect(page).toHaveURL(/computers/);
        await page.getByRole('link',{name:'Notebooks'}).first().click();
        await expect(page).toHaveURL(/notebooks/)
        await  page.locator('.product-item').click();
        // await notebook.isVisible();
        // await notebook.click();
        expect(page).toHaveText("Products specifications");
         
   })

   test("validate value from Electronics Tab",async({})=>{
        await page.getByRole('link',{name:'Electronics'}).first().click();
        expect(page).toHaveURL(/electronics/);
        await page.getByRole('link',{name:'Camera, photo'}).first().click();
        expect(page).toHaveURL(/camera-photo/);
        await page.locator('.product-item').nth(0).click();
        expect(page).toHaveText('Product tags');

   })

   test("Logout from applciation",async({})=>{
    console.log("Test block 2");
   })

   test.afterEach("Launch applciation",async({})=>{
    console.log("After each block");
   });

   test.afterAll("Launch applciation",async({})=>{
    console.log("After all block");
   });

    
   });