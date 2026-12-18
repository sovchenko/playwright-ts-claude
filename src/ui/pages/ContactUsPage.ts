import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class ContactUsPage extends BasePage {
  protected readonly path = '/contact_us';

  readonly heading: Locator;
  readonly successMessage: Locator;
  readonly homeButton: Locator;
  private readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Get In Touch' });
    this.successMessage = page.locator('.status.alert-success');
    this.homeButton = page.locator('#form-section a.btn-success');
    this.submitButton = page.locator('[data-qa="submit-button"]');
  }

  async submit(form: { name: string; email: string; subject: string; message: string; file: string }): Promise<void> {
    // The form is submitted via AJAX; its handler is only attached once the page has fully loaded.
    await this.page.waitForLoadState('load');
    const qa = (id: string) => this.page.locator(`[data-qa="${id}"]`);
    await qa('name').fill(form.name);
    await qa('email').fill(form.email);
    await qa('subject').fill(form.subject);
    await qa('message').fill(form.message);
    await this.page.locator('input[name="upload_file"]').setInputFiles(form.file);
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.submitButton.click();
  }
}
