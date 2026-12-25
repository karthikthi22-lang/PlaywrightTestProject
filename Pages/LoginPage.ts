import { Page, Locator, expect } from "@playwright/test";

import {basePage} from './basePage';

export class loginPage extends basePage{

    private username:Locator;
    private password:Locator;
    private loginbutton: Locator;


constructor(page:Page){
super(page);

this.username = page.getByPlaceholder("Username")
this.password = page.getByPlaceholder("Password")
this.loginbutton = page.getByRole('button', {'name':'Login'})

} 

async login(user:string , pass:string):Promise<void>{
await this.enterText(this.username, user)
await this.enterText(this.password, pass)
await this.clickElement(this.loginbutton)
}



}