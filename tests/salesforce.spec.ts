import test from "playwright/test";

test('secrets demo',async({page})=>{

    await page.goto(process.env.SF_URL as string)
    await page.fill("#username",process.env.SF_USERNAME as string)
    await page.fill("#password",process.env.SF_PASSWORD as string)
    await page.click("#Login")
})