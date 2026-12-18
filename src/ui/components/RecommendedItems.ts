import type { Locator, Page } from '@playwright/test';
import { ProductCard } from './ProductCard.js';
import { ProductList } from './ProductList.js';

export class RecommendedItems extends ProductList {
  readonly heading: Locator;
  readonly previousArrow: Locator;
  readonly nextArrow: Locator;

  constructor(page: Page) {
    super(page.locator('#recommended-item-carousel'));
    this.heading = page.getByRole('heading', { name: 'recommended items' });
    this.previousArrow = this.root.locator('.left.recommended-item-control');
    this.nextArrow = this.root.locator('.right.recommended-item-control');
  }

  /** First card on the currently displayed carousel slide. */
  visibleCard(): ProductCard {
    return new ProductCard(this.root.locator('.item.active .product-image-wrapper').first());
  }
}
