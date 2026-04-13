import {test,expect} from '@playwright/test'
import { constants } from 'node:buffer';

test('LoginPage',async({page}) =>{

    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByRole('link',{name:"Log in"}).click();
    await expect(page.getByRole('heading', { name: 'Welcome, Please Sign In!' })).toBeVisible();
    await page.locator("#Email").fill("digitalacademy@gmail.com");
    await page.locator("#Password").fill("digital@123");

   
   await page.getByRole("button",{name:"Log in"}).click();
 
   await expect(page.getByText('Log out')).toBeVisible();
    await page.pause();




})

