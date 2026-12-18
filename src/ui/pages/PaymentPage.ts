import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';
import type { paymentCard } from '../data/user.js';

export class PaymentPage extends BasePage {
  protected readonly path = '/payment';

  readonly payButton: Locator;
  readonly orderPlacedMessage: Locator;
  readonly successMessage: Locator;
  readonly downloadInvoiceLink: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.payButton = page.locator('[data-qa="pay-button"]');
    this.orderPlacedMessage = page.locator('[data-qa="order-placed"]');
    this.successMessage = page.getByText('Congratulations! Your order has been confirmed!');
    this.downloadInvoiceLink = page.getByRole('link', { name: 'Download Invoice' });
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  async pay(card: typeof paymentCard): Promise<void> {
    const qa = (id: string) => this.page.locator(`[data-qa="${id}"]`);
    await qa('name-on-card').fill(card.name);
    await qa('card-number').fill(card.number);
    await qa('cvc').fill(card.cvc);
    await qa('expiry-month').fill(card.expiryMonth);
    await qa('expiry-year').fill(card.expiryYear);
    await this.payButton.click();
  }
}
