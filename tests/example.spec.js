// @ts-check //import test from Playwright 

// //To open a page 

//  import { chromium, test} from '@playwright/test';
// // import { dir } from 'node:console';

// test("page", async({page})=>{
// //     await page.goto('https://www.google.com/');

// // });


// //To open from browser ,create context and create page

// test("Browser", async () => {
//     const browser = await chromium.launch();
//     const context = await browser.newContext();
//     const page = await context.newPage();
//     await page.goto('https://www.google.com/');
//     await browser.close();
// });


// //screenrecording and screenshot

// import{test} from '@playwright/test';
// test("Screen Recording Demo", async({browser}) => {
//        const context = await browser.newContext({

//      recordVideo:{   //to record this video
//         dir:'./screen'
//     }
// });
//     const page = await context.newPage();
//     await page.goto('https://www.google.com/');
//     await page.waitForTimeout(3000);
//     await context.close();
// });


// screenshot

// import {test} from '@playwright/test';
// test('screenshot', async({page})=>{
//     await page.goto('https://www.google.com/');//go to this page
//     await page.screenshot({path:'./screenshot/google.png'})   //taking screenshot of that page 
// })

//Forward Navigation Demo
// import { test } from '@playwright/test';

// test('Forward Navigation Demo', async ({ page }) => {
// await page.goto('https://www.google.com');
// await page.goto('https://www.github.com');

//     // Go back to google
//     await page.goBack();
//     recordVideo:{   //to record this video
//        dir:'./screen'
//    }

//     // Go forward to GitHub
//     await page.goForward();


// });

// import { test } from '@playwright/test';

// test('Forward Navigation Demo', async ({ page }) => {
// await page.goto('https://www.google.com');
// await page.goto('https://www.github.com');

//     // Go back to google
//     await page.goBack();
//     recordVideo:{   //to record this video
//        dir:'./screen'
//    }

//     // Go forward to GitHub
//     await page.goForward();


// });
import { test } from '@playwright/test';

test('Forward Navigation Demo', async ({ page }) => {
await page.goto('https://www.google.com');
await page.goto('https://www.amazon.in');

    // Go back to google
    await page.goBack();
    recordVideo:{   //to record this video
       dir:'./screen'
   }

    // Go forward to GitHub
    await page.goForward();


});



