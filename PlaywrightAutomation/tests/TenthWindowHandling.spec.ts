import test,{Locator} from '@playwright/test'

test("Switching window", async({browser})=>{
    const context = await  browser.newContext();
    const page = await context.newPage();
    await page.goto("https://demo.automationtesting.in/Windows.html");
    console.log("Title of the page is " +await page.title());
    await page.getByRole('button', {name:'click'}).click();

    const [newPage] = await  Promise.all([
        context.waitForEvent('page')
    ]);

    console.log("Title of the new page is " +await newPage.title());

    await page.bringToFront();
    await page.getByRole('link',{name:'Open New Seperate Windows'}).click();

    await newPage.close();
    await page.pause();

})