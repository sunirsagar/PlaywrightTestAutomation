import {test,expect} from '@playwright/test'
import { constants } from 'node:buffer';
const logindata = JSON.parse(JSON.stringify(require('../TestData/logindata.json')))

test('LoginPage with multiple values',{tag:'@smoke'},async({page}) =>{

    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByRole('link',{name:"Log in"}).click();
    await expect(page.getByRole('heading', { name: 'Welcome, Please Sign In!' })).toBeVisible();
    await page.locator("#Email").fill(logindata.email);
    await page.locator("#Password").fill(logindata.password);

   
   await page.getByRole("button",{name:"Log in"}).click();
 
//    await expect(page.getByText('Log out')).toBeVisible();
    await page.pause();




})

