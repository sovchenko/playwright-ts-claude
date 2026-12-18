import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { SubscriptionFooter } from '../components/index.js';

export class CartPage extends BasePage {
  protected readonly path = '/view_cart';

  readonly rows: Locator;
  readonly emptyMessage: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly checkoutModalRegisterLink: Locator;
  readonly footer: SubscriptionFooter;

  constructor(page: Page) {
    super(page);
    this.rows = page.locator('#cart_info_table tbody tr');
    this.emptyMessage = page.locator('#empty_cart');
    this.proceedToCheckoutButton = page.getByText('Proceed To Checkout');
    this.checkoutModalRegisterLink = page.locator('#checkoutModal').getByRole('link', { name: 'Register / Login' });
    this.footer = new SubscriptionFooter(page);
  }

  row(productName: string): Locator {
    return this.rows.filter({ has: this.page.locator('.cart_description h4 a', { hasText: productName }) });
  }

  price(productName: string): Locator {
    return this.row(productName).locator('.cart_price p');
  }

  quantity(productName: string): Locator {
    return this.row(productName).locator('.cart_quantity button');
  }

  total(productName: string): Locator {
    return this.row(productName).locator('.cart_total_price');
  }

  async remove(productName: string): Promise<void> {
    await this.row(productName).locator('.cart_quantity_delete').click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.proceedToCheckoutButton.click();
  }
}
