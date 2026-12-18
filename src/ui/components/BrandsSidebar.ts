import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class BrandsSidebar extends BaseComponent {
  readonly heading: Locator;
  readonly brandLinks: Locator;

  constructor(page: Page) {
    super(page.locator('.brands_products'));
    this.heading = this.root.getByRole('heading', { name: 'Brands' });
    this.brandLinks = this.root.locator('a');
  }

  brandLink(name: string): Locator {
    return this.root.getByRole('link', { name });
  }

  async selectBrand(name: string): Promise<void> {
    await this.brandLink(name).click();
  }
}
