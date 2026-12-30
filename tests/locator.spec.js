import { test } from '@playwright/test'

test('select drop', async ({browser}) =>{
    const context1 = await browser.newcontext();
    const amazon = await context1.newpage();
    await amazon.goto("https://www.amazon.in/")
    
})