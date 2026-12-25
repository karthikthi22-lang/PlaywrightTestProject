import { test, Page, Locator, expect, Browser, BrowserContext } from "@playwright/test";
import {browserFactory} from '../browserFactory/browserConfig';
import {loginPage} from '../Pages/LoginPage';


test('Verify Login Test', async({})=>{

    const browser = await browserFactory.launchBrowser('chrome');
    const newPage = await browserFactory.newPage(browser);
    const lpage = new loginPage(newPage);





});


test("Test001", async({})=>{})