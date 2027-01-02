import { Page, Locator, expect } from "@playwright/test";
import path from "node:path";
import { stringify } from "node:querystring";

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
await expect(element).toBeVisible();
await expect(element).toBeEnabled();

}

async enterText(element:Locator, text:string):Promise<void>{
  await element.fill(text)
  await expect(element).toHaveValue(text);
}

async clearText(element:Locator):Promise<void>{
   await element.clear();
}

async getListTextfromLocator(element:Locator, expListText?:number):Promise<string[]>{
await expect(element.last()).toBeVisible();  
//await expect(element).toHaveCount(expListText);
let alltextlocator =await element.all();
let actualListText:string[]=[]
for(const one of alltextlocator){
    let actualText:string = await one.innerText();
    actualListText.push(actualText);
}
return actualListText;
}

async verifyListMatchesWithActual(element:Locator, expListText:string[]):Promise<void>{
await expect(element.last()).toBeVisible();  
await expect(element).toHaveCount(expListText.length);
let alltextlocator =await element.all();
let actualListText:string[]=[]
for(const one of alltextlocator){
    let actualText:string = await one.innerText();
    actualListText.push(actualText);
}
expect(actualListText).toStrictEqual(expListText);

}


async verifyAscendingOrder(element:Locator, expListText:string[], caseSensitive?:boolean):Promise<void>{
let listText = await this.getListTextfromLocator(element, expListText.length)
let sortedList:string[];

if(caseSensitive){
    sortedList = [...listText].sort((a,b)=>a.localeCompare(b, undefined, { sensitivity: 'base' }))
}else{
 sortedList = [...listText].sort((a,b)=>a.localeCompare(b))
}
expect(listText).toStrictEqual(sortedList);
}


async verifyDescendingOrder(element:Locator, expListText:string[], caseSensitive?:boolean):Promise<void>{
let listText = await this.getListTextfromLocator(element, expListText.length)
let sortedList:string[];

if(caseSensitive){
    sortedList = [...listText].sort((a,b)=>b.localeCompare(a, undefined, { sensitivity: 'base' }))
}else{
 sortedList = [...listText].sort((a,b)=>b.localeCompare(a))
}
 expect(listText).toStrictEqual(sortedList);
}

}