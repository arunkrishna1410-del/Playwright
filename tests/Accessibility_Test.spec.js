import AxeBuilder from '@axe-core/playwright';
//- Imports the Axe accessibility testing library. //It helps identify accessibility issues on a webpage.
import {test,expect} from '@playwright/test';

test('acceccibility Test', async({page})=>{
    await page.goto("https://apps.uat.mspsandbox.com/appointment/#/login");

   
       const results = await new AxeBuilder({ page }).analyze();
//- Axe scans the current webpage. //It checks for accessibility issues such as:- Missing form labels - Missing image alternative text.
//- Insufficient color contrast. - Incorrect accessibility attributes.
    // Print accessibility violations
    console.log(results.violations);

    // Verify accessibility violations
    expect(results.violations).toEqual([]);
//Checks whether Axe found any accessibility violations.
//- If the violations array is empty, the test passes.
//- If violations are found, the test fails and reports them.
})