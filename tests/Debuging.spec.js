import {test,expect} from '@playwright/test'
import path from 'node:path';

test('debuging',async({page})=>{
    let username = 'interviewerb@gmail.com';
    let password = 'Admin@123'
    await page.goto('https://apps.uat.mspsandbox.com/INTERVIEWER/');
    console.log('Page opened')
    // await page.getByPlaceholder('Enter Email Address').fill(username);
    // await page.getByPlaceholder('Enter Password').fill(password);
    // await page.locator('button[type="submit"]').click();
    

    // let checkit = await page.getByText('Blantyre');
    // await expect(checkit).toBeVisible();

})


