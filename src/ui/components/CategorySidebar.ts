import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export type Category = 'Women' | 'Men' | 'Kids';

export class CategorySidebar extends BaseComponent {
  constructor(page: Page) {
    super(page.locator('#accordian'));
  }

  categoryToggle(category: Category): Locator {
    return this.root.getByRole('link', { name: category });
  }

  subCategoryLink(category: Category, subCategory: string): Locator {
    return this.root.locator(`#${category}`).getByRole('link', { name: subCategory });
  }

  async openSubCategory(category: Category, subCategory: string): Promise<void> {
    await this.categoryToggle(category).click();
    await this.subCategoryLink(category, subCategory).click();
  }
}
