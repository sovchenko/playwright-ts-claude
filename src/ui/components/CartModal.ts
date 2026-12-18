import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class CartModal extends BaseComponent {
  readonly title: Locator;
  readonly message: Locator;
  readonly viewCartLink: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page.locator('#cartModal'));
    this.title = this.root.locator('.modal-title');
    this.message = this.root.locator('.modal-body p').first();
    this.viewCartLink = this.root.getByRole('link', { name: 'View Cart' });
    this.continueShoppingButton = this.root.getByRole('button', { name: 'Continue Shopping' });
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async viewCart(): Promise<void> {
    await this.viewCartLink.click();
  }
}
