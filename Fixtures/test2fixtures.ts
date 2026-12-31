import {test as base, expect, Locator, Browser, BrowserContext, Page} from '@playwright/test'

type testfix = {
    firstMessage : string
    secondMessage : string
}

export const test = base.extend<testfix>({

    firstMessage:async({}, use)=>
    {
const message ='Print first Message'
await use(message)
    },

    secondMessage:async({firstMessage}, use)=>
    {
const smessage =firstMessage.concat(" SecondMessage")
await use(smessage)
    }
})

export { expect };