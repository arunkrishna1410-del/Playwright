// @ts-check
import { test, expect } from '@playwright/test';

test.use({
  storageState: { cookies: [], origins: [] },
});

test('sign in to the appointment UAT application', async ({ page }) => {
  await page.goto('https://apps.uat.mspsandbox.com/appointment/#/login');

  await expect(page.getByRole('textbox', { name: 'Enter Email Address' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Enter Email Address' }).fill('document@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('Admin@123');
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page).toHaveURL(/#\/search-arn$/);
  await expect(page.getByRole('heading', { name: 'DOCUMENT VERIFICATION STAGE' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'ARN Number' })).toBeVisible();
});
