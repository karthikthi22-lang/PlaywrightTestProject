import { Browser, chromium, firefox, Page, webkit } from "@playwright/test";


export class browserFactory{

static async launchBrowser(browserName:string):Promise<Browser>
{
switch(browserName.toLowerCase()){
case 'chrome' :
return await chromium.launch({headless:false});
case 'webkit':
    return await webkit.launch({headless :false});
case 'firefox':
    return await firefox.launch({headless : false})
    default:
     throw new Error(`Invalid browser name: ${browserName}`);
    
}
}

static async newPage(browser:Browser):Promise<Page>
{
const context = await browser.newContext();
    const newpage = await context.newPage();
   return newpage;
}


}