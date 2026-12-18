import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class SubscriptionFooter extends BaseComponent {
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly submitButton: Locator;
  readonly successAlert: Locator;

  constructor(page: Page) {
    super(page.locator('#footer'));
    this.heading = this.root.getByRole('heading', { name: 'Subscription' });
    this.emailInput = this.root.locator('#susbscribe_email');
    this.submitButton = this.root.locator('#subscribe');
    this.successAlert = this.root.locator('#success-subscribe .alert-success');
  }

  async subscribe(email: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.submitButton.click();
  }
}
