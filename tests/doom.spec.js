import { test } from '@playwright/test';

  test( 'learning', async ({ page})=> {
    await page.goto('https://www.redbus.in/');
    await page.screenshot({ path: 'screenshot/redbus.png'})
    await page.waitForTimeout(3000);
    const pageUrl = await page.url();
    console.log(pageUrl);

    await page.goto('https://www.flipkart.com/');
    const flipkartTitle = await page.title();
    console.log(flipkartTitle);

    await page.goto('https://www.amazon.in/');
    await page.waitForTimeout(3000);
    await page.screenshot({path: 'screenshot/amazonTitle.png'})

    const amazonTitle = await page.title();
    console.log(amazonTitle);


    await page.goBack();
    await page.goForward();
  }
)