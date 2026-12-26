import { Page, Locator, expect } from "@playwright/test";
import path from "node:path";

export class basePage{

protected page:Page;

    constructor(page:Page){
this.page = page;

    }

    async navigateToURL(url:string):Promise<void>{
await this.page.goto(url);
}

async clickElement(element:Locator):Promise<void>{
    element.click();
}

async verifyElementVisible(element:Locator):Promise<void>{
expect(element).toBeVisible();

}

async enterText(element:Locator, text:string):Promise<void>{
    element.fill(text)
}

async clearText(element:Locator):Promise<void>{
    element.clear();
}




    
}