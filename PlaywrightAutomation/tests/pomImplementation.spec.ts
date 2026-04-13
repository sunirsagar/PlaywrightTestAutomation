import {expect,test} from '@playwright/test'

const {BaseClass} = require('../POMRepositories/BaseClass');
const {HomePagePom} = require('../POMRepositories/HomePagePom');
const {LoginPagePom} = require ('../POMRepositories/LoginPagePom');
const {DashboardPage} = require('../POMRepositories/DashboardPage');

test.describe.serial('End to End automation useing POM', async()=>{

    let page:any
    let BaseClass:any;
    let HomePagePom:any;
    let LoginPagePom:any;
    let DashboardPage:any;

    test.beforeAll("Launching an application", async({browser})=>{
        const context = await browser.newContext();
        page = await context.newPage();
        BaseClass = new BaseClass(page);
        HomePagePom = new HomePagePom(page);
        LoginPagePom = new LoginPagePom(page);
        DashboardPage = new DashboardPage(page);
        await BaseClass.gotoURL('');

    })
    test('Navigate to Login Page', async({})=>{
        await HomePagePom.clickLoginButton();
    })

    test('Login into an application', async({})=>{

        await LoginPagePom.enterEmailText('digitalacademy@gmail.com');
        await LoginPagePom.enterPasswordText('digital@123');
        await LoginPagePom.loginButton()
    })


