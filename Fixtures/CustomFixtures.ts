import {test as base, expect} from '@playwright/test'
import { loginPage } from '../Pages/LoginPage'
import { browserFactory } from '../browserFactory/browserConfig'
import { basePage } from '../Pages/basePage'


type testFixtures={

    logincreation: loginPage;
    browsercreation :browserFactory;
    basecreation : basePage
 
}

base.extend<testFixtures>({

    logincreation: async({page}, use)=> {
        const login = new loginPage(page);

        await use(login)


    }
})