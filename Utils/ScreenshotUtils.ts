
import { test, Page } from '@playwright/test';
import * as path from 'node:path';
import * as fs from 'node:fs';

export class ScreenshotUtil {

    static async captureScreenshot(
        page: Page
    ): Promise<void> {

        const testName = test.info().title;

        const sanitizedName = testName.replace(/[^a-zA-Z0-9-_]/g, '_');
        const screenshotDir = path.join(
            process.cwd(),
            'screenshots'
        );

        // Create folder if it doesn't exist
        if (!fs.existsSync(screenshotDir)) {
            fs.mkdirSync(screenshotDir, { recursive: true });
        }

        // Generate screenshot file name
        const fileName = `${sanitizedName}_${Date.now()}.png`;

        const filePath = path.join(screenshotDir, fileName);

        // Capture screenshot
        const screenshot = await page.screenshot({
            fullPage: true
        });

        // Save screenshot locally
        fs.writeFileSync(filePath, screenshot);

        // Attach screenshot to HTML report
        await test.info().attach(testName + '_Screenshot', {
            body: screenshot,
            contentType: 'image/png'
        });

        console.log('Screenshot captured:', filePath);

        
    }
}
