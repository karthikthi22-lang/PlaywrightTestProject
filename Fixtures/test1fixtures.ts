import{test as base, expect, Locator, Browser, BrowserContext, Page} from '@playwright/test' 


type myfix ={
    loginMessage:string
}


export const test = base.extend<myfix>({

loginMessage:async({}, use)=>{

const message ='Welcome to Playwright'

await use(message);

}
})

export {expect};


