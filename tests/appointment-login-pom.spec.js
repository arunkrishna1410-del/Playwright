// @ts-check
import { test, expect } from '@playwright/test';
import { AppointmentLoginPage } from '../pages/AppointmentLoginPage.js';
import { DocumentVerificationPage } from '../pages/DocumentVerificationPage.js';

test.use({
  storageState: { cookies: [], origins: [] },
});

test('sign in to the appointment UAT application using page objects', async ({ page }) => {
  const loginPage = new AppointmentLoginPage(page);
  const documentVerificationPage = new DocumentVerificationPage(page);

  await loginPage.navigate();
  await expect(loginPage.emailInput).toBeVisible();
  await loginPage.login('document@gmail.com', 'Admin@123');

  await expect(page).toHaveURL(/#\/search-arn$/);
  await expect(documentVerificationPage.stageHeading).toBeVisible();
  await expect(documentVerificationPage.locationText).toBeVisible();
  await expect(documentVerificationPage.arnHeading).toBeVisible();
});
