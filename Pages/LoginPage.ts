import { Page, Locator, expect } from "@playwright/test";
import { ScreenshotUtil } from "../Utils/ScreenshotUtils";
import {basePage} from './basePage';

export class loginPage extends basePage{

    private username:Locator;
    private password:Locator;
    private loginbutton: Locator;
    private errorMessage : Locator;


constructor(page:Page){
super(page);

this.username = page.getByPlaceholder("Username")
this.password = page.getByPlaceholder("Password")
this.loginbutton = page.getByRole('button', {'name':'Login'})
this.errorMessage = page.locator('//div[@class="error-message-container error"]')

} 

async login(user:string , pass:string):Promise<void>{
await this.enterText(this.username, user)
await this.enterText(this.password, pass)
await this.clickElement(this.loginbutton)
}

async verifyPageTitle(title:string){
await expect(this.page).toHaveTitle(title);
console.log(`Actual title is ${this.page.title()}`)
console.log(`Expected Title is ${title}`)

}

async verifyErrorMessage(text:string):Promise<void>{
await expect(this.errorMessage).toBeVisible();
await expect(this.errorMessage).toContainText(text);
const actualText = this.errorMessage.innerText()
console.log(`Actual text is ${actualText}`);
console.log(`Expected text is ${text}`);
}

}