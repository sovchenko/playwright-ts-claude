import type { Locator, Page } from '@playwright/test';
import { ProductList } from './ProductList.js';

export class FeaturedItems extends ProductList {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page.locator('.features_items'));
    this.heading = this.root.getByRole('heading', { name: 'Features Items' });
  }
}
