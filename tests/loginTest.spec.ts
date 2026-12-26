//import { Page, Locator, Browser, BrowserContext } from "@playwright/test";
import {browserFactory} from '../browserFactory/browserConfig';
import {loginPage} from '../Pages/LoginPage';
import {test, expect} from '../Fixtures/CustomFixtures';
import { ScreenshotUtil } from '../Utils/ScreenshotUtils';
import { ExcelUtil } from '../Utils/ExcelUtils';
import { CryptoUtil } from '../Utils/CryptoUtils';



const testData = ExcelUtil.readExcel(
    './Test Data/Credentials.xlsx',
    'Sheet1'
);

test.describe('Data Driven Login Tests', () => {

    testData.forEach((data, index) => {

        test(
            `Verify Login Test - TC${String(index + 1).padStart(3, '0')} - ${data.Username}`,
            async ({ loginPage, page }) => {

                await loginPage.navigateToURL(
                    "https://www.saucedemo.com/"
                );

                const encryptedPassword = data.Password;
                const decryptedPassword =
                    CryptoUtil.decryptPassword(encryptedPassword);

                await loginPage.login(
                    data.Username,
                    decryptedPassword
                );

                if (data.Expected === 'Success') {

                    await expect(page).toHaveURL(/inventory/);
                    await ScreenshotUtil.captureScreenshot(page);

                } else {

                    await expect(
                        page.locator('//h3[@data-test="error"]')
                    ).toBeVisible();

                    await ScreenshotUtil.captureScreenshot(page);
                }
            }
        );
    });
});