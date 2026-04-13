class BaseClass{
    protected page:any;

    constructor(page:any){
        this.page=page;

    }

    async gotoURL(url:string){
        await this.page.goto(url);

    }

}
export {BaseClass}