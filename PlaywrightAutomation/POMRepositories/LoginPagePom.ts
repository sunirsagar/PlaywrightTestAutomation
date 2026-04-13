import {BaseClass} from './BaseClass'

class LoginPagePom extends BaseClass{

    emailText:any;
    passwordText:any;
    loginButton:any;

    constructor(page:any){
        super(page);
        this.emailText=page.locator('#Email');
        this.passwordText=page.locator("#Password");
        this.loginButton=page.locator("[value='Login']");   }
    async enterEmailText(email:string){
        await this.emailText.fill(email);

    }   
    
    async enterPasswordText(password:string){
        await this.passwordText.fill(password);
    }

    async clickLoginButton(){
    await this.loginButton.click();
    }
}

