import {test} from '@playwright/test'

test("Demo Blaze Login", async({page})=>{

    await page.goto("https://demoblaze.com/");
    await page.getByRole('link',{name:'Sign up'}).click();

    // const [newPage] = await Promise.all([page)

    await page.locator('#sign-username').fill("Sunitha");
    await page.locator('#sign-password').fill('Password');
    await page.getByRole('button',{name:"Sign up"}).click();

    page.on("dialog",async(dialog)=>{
        console.log(`Dialog message is ${dialog.message()}`);
        await dialog.dismiss();
    })
    await page.pause();
    
})