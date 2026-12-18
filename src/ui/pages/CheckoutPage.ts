import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';
import type { UserData } from '../data/user.js';
import { expect } from '@playwright/test';

export class CheckoutPage extends BasePage {
  protected readonly path = '/checkout';

  readonly deliveryAddress: Locator;
  readonly billingAddress: Locator;
  readonly orderReview: Locator;
  readonly commentBox: Locator;
  readonly placeOrderLink: Locator;

  constructor(page: Page) {
    super(page);
    this.deliveryAddress = page.locator('#address_delivery');
    this.billingAddress = page.locator('#address_invoice');
    this.orderReview = page.locator('#cart_info');
    this.commentBox = page.locator('textarea[name="message"]');
    this.placeOrderLink = page.getByRole('link', { name: 'Place Order' });
  }

  async expectAddress(address: Locator, user: UserData): Promise<void> {
    for (const value of [
      user.title,
      user.firstName,
      user.lastName,
      user.company,
      user.address,
      user.address2,
      user.city,
      user.state,
      user.zipcode,
      user.country,
      user.mobile,
    ]) {
      await expect(address).toContainText(value);
    }
  }

  async placeOrder(comment: string): Promise<void> {
    await this.commentBox.fill(comment);
    await this.placeOrderLink.click();
  }
}
