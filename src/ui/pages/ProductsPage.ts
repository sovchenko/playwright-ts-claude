import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { BrandsSidebar, CategorySidebar, ProductList } from '../components/index.js';

export class ProductsPage extends BasePage {
  protected readonly path = '/products';

  readonly heading: Locator;
  readonly products: ProductList;
  readonly categories: CategorySidebar;
  readonly brands: BrandsSidebar;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('.features_items .title');
    this.products = new ProductList(page.locator('.features_items'));
    this.categories = new CategorySidebar(page);
    this.brands = new BrandsSidebar(page);
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }
}
