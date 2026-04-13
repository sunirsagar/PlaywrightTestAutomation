import {test,expect} from '@playwright/test'

test("calender test", async({page})=>{
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    expect(page.getByRole('link',{name:'Green'})).toBeVisible();
    
})