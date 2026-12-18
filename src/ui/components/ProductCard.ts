import type { Locator } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class ProductCard extends BaseComponent {
  readonly image: Locator;
  readonly price: Locator;
  readonly name: Locator;
  readonly addToCartButton: Locator;
  readonly viewProductLink: Locator;

  constructor(root: Locator) {
    super(root);
    const info = root.locator('.productinfo');
    this.image = info.locator('img');
    this.price = info.locator('h2');
    this.name = info.locator('p');
    this.addToCartButton = info.locator('.add-to-cart');
    this.viewProductLink = root.getByRole('link', { name: 'View Product' });
  }

  async hover(): Promise<void> {
    await this.root.hover();
  }

  async getName(): Promise<string> {
    return (await this.name.innerText()).trim();
  }

  async getPrice(): Promise<number> {
    const text = await this.price.innerText();
    return Number(text.replace(/\D/g, ''));
  }

  async addToCart(): Promise<void> {
    await this.hover();
    // The hover overlay duplicates the button; click the visible one.
    await this.root.locator('.overlay-content .add-to-cart').click();
  }

  async openDetails(): Promise<void> {
    await this.viewProductLink.click();
  }
}
