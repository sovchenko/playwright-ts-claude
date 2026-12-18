import type { Locator } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';
import { ProductCard } from './ProductCard.js';

export class ProductList extends BaseComponent {
  readonly cards: Locator;

  constructor(root: Locator) {
    super(root);
    this.cards = root.locator('.product-image-wrapper');
  }

  count(): Promise<number> {
    return this.cards.count();
  }

  at(index: number): ProductCard {
    return new ProductCard(this.cards.nth(index));
  }

  byName(name: string): ProductCard {
    return new ProductCard(
      this.cards.filter({ has: this.root.page().locator('.productinfo p', { hasText: name }) }).first(),
    );
  }

  async allNames(): Promise<string[]> {
    return (await this.cards.locator('.productinfo p').allInnerTexts()).map((n) => n.trim());
  }
}
