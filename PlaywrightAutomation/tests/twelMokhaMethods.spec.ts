import {expect, test} from '@playwright/test'


test.describe.serial('Login Logout test',()=>{
   test.beforeAll("Launch applciation",async({})=>{
    console.log("Before all applciation");
   });

   test.beforeEach("Login to applciation",async({})=>{
    console.log("Before each block");
   });

   test("validate value from applciation",async({})=>{
    console.log("Test block 1");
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