import {expect, test} from '@playwright/test'
const logindata = JSON.parse(JSON.stringify(require('../TestData/logindata.json')))


test.describe.serial('Multiple test data test',()=>{
   let page:any;
    test.beforeAll('Launch Application',async({browser})=>{
        const context = await browser.newContext();
        page= await context.newPage();
        await page.goto("https://demowebshop.tricentis.com/")
        await expect(page).toHaveTitle("Demo Web Shop")
    });

// for (const user of logindata){
logindata.forEach((data: any, index:number) =>{  
    test(`validate data for ${data.email}[${index}]`, async()=>{
            await page.goto("https://demowebshop.tricentis.com/")
            await page.getByRole('link',{name:"Log in"}).click();
            await expect(page.getByRole('heading', { name: 'Welcome, Please Sign In!' })).toBeVisible();
            
            await page.locator("#Email").fill(data.email);
            await page.locator("#Password").fill(data.password);
            await page.getByRole("button",{name:"Log in"}).click();
            
            //    await expect(page.getByText('Log out')).toBeVisible();
            await page.pause();
            
    });

  });
   
    
});