import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class ProductDetailPage extends BasePage {
  protected readonly path = '/product_details/1';

  readonly name: Locator;
  readonly category: Locator;
  readonly price: Locator;
  readonly availability: Locator;
  readonly condition: Locator;
  readonly brand: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly reviewHeading: Locator;
  readonly reviewSuccess: Locator;
  private readonly reviewName: Locator;
  private readonly reviewEmail: Locator;
  private readonly reviewText: Locator;
  private readonly reviewSubmit: Locator;

  constructor(page: Page) {
    super(page);
    const info = page.locator('.product-information');
    this.name = info.locator('h2');
    this.category = info.getByText('Category:');
    this.price = info.locator('span span');
    this.availability = info.getByText('Availability:');
    this.condition = info.getByText('Condition:');
    this.brand = info.getByText('Brand:');
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = page.locator('button.cart');
    this.reviewHeading = page.getByRole('link', { name: 'Write Your Review' });
    this.reviewSuccess = page.locator('#review-section .alert-success');
    this.reviewName = page.locator('#name');
    this.reviewEmail = page.locator('#email');
    this.reviewText = page.locator('#review');
    this.reviewSubmit = page.locator('#button-review');
  }

  async addToCart(quantity?: number): Promise<void> {
    if (quantity !== undefined) await this.quantityInput.fill(String(quantity));
    await this.addToCartButton.click();
  }

  async submitReview(name: string, email: string, review: string): Promise<void> {
    await this.reviewName.fill(name);
    await this.reviewEmail.fill(email);
    await this.reviewText.fill(review);
    await this.reviewSubmit.click();
  }
}
