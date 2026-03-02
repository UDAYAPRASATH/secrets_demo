import test from "playwright/test";

test('secrets demo',async({page})=>{

    await page.goto(process.env.SF_url as string)
    await page.fill("#username",process.env.SF_username as string)
    await page.fill("#password",process.env.SF_password as string)
    await page.click("#Login")
})