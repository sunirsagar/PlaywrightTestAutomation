import {BaseClass} from "./BaseClass"

class HomePagePom extends BaseClass{
    loginlink:any;
    constructor(page:any){
        super(page);
        this.loginlink= page.getByRole('link',{name:'Log in'});

    }

    async clickLoginLink(){
        await this.loginlink.click();
        }
}