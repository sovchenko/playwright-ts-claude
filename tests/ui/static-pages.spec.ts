import path from 'node:path';
import { expect, test } from './fixtures.js';

const uploadFile = path.resolve(import.meta.dirname, 'data', 'upload.txt');

test.describe('Static pages and scrolling', () => {
  test('TC6: Contact Us Form', async ({ app }) => {
    const { home, contactUs } = app;

    await home.goto();
    await expect(home.hero.heading).toBeVisible();
    await home.header.contactUsLink.click();
    await expect(contactUs.heading).toBeVisible();

    await contactUs.submit({
      name: 'John Tester',
      email: 'john.tester@example.com',
      subject: 'Question about an order',
      message: 'Hello, this is an automated test message.',
      file: uploadFile,
    });
    await expect(contactUs.successMessage).toHaveText('Success! Your details have been submitted successfully.');

    await contactUs.homeButton.click();
    await expect(home.hero.heading).toBeVisible();
  });

  test('TC7: Verify Test Cases Page', async ({ app }) => {
    const { home, testCases } = app;

    await home.goto();
    await expect(home.hero.heading).toBeVisible();
    await home.header.testCasesLink.click();
    await expect(app.page).toHaveURL(/\/test_cases/);
    await expect(testCases.heading).toBeVisible();
  });

  test("TC25: Verify Scroll Up using 'Arrow' button and Scroll Down functionality", async ({ app }) => {
    const { home } = app;

    await home.goto();
    await expect(home.hero.heading).toBeVisible();

    await app.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(home.footer.heading).toBeInViewport();

    await home.scrollUpArrow.click();
    await expect(home.hero.subHeading).toBeInViewport();
    await expect(home.hero.subHeading).toHaveText('Full-Fledged practice website for Automation Engineers');
  });

  test("TC26: Verify Scroll Up without 'Arrow' button and Scroll Down functionality", async ({ app }) => {
    const { home } = app;

    await home.goto();
    await expect(home.hero.heading).toBeVisible();

    await app.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(home.footer.heading).toBeInViewport();

    await app.page.evaluate(() => window.scrollTo(0, 0));
    await expect(home.hero.subHeading).toBeInViewport();
    await expect(home.hero.subHeading).toHaveText('Full-Fledged practice website for Automation Engineers');
  });
});
