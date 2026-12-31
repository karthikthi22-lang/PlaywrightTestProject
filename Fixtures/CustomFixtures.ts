
import {
    test as base,
    expect,
    Browser,
    BrowserContext,
    Page
} from '@playwright/test';


import { loginPage } from '../Pages/LoginPage'
import { browserFactory } from '../browserFactory/browserConfig'
import { basePage } from '../Pages/basePage'


// Test-scoped fixtures
type MyFixtures = {
    context: BrowserContext;
    page: Page;    
    basePage: basePage;
    loginPage: loginPage;
   
};

// Worker-scoped fixture
type MyWorkerFixtures = {
    browser: Browser;
};

export const test = base.extend<MyFixtures, MyWorkerFixtures>({

    // 1. Browser creation
    browser: [async ({}, use) => {

        const browser = await browserFactory.launchBrowser('chrome');

        await use(browser);

        await browser.close();

    }, { scope: 'worker' }],

    // 2. Browser context creation
    context: async ({ browser }, use) => {

        const context = await browser.newContext();

        await use(context);

        await context.close();
    },

    // 3. Page creation
    page: async ({ context }, use) => {

        const page = await context.newPage();

        await use(page);
    },

    // 4. BasePage object creation
    basePage: async ({ page }, use) => {

        const base = new basePage(page);

        await use(base);
    },

    // 5. LoginPage object creation
    loginPage: async ({ page }, use) => {

        const login = new loginPage(page);

        await use(login);
    }
    //,

    // 6. ContactPage object creation
    // contactPage: async ({ page }, use) => {

    //     const contact = new ContactPage(page);

    //     await use(contact);
    // },

    // // 7. StudyPage object creation
    // studyPage: async ({ page }, use) => {

    //     const study = new StudyPage(page);

    //     await use(study);
    // }
});

export { expect };