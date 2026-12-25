import {test as base, expect, Page} from "@playwright/test"

type testfixtures = {
    helloworld:any
}

export const test = base.extend<testfixtures>({ 

helloworld: async({}, use:any)=>{

console.log("Step1")

await use()

console.log("Last Step")

}



})