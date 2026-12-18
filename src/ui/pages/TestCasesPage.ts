import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class TestCasesPage extends BasePage {
  protected readonly path = '/test_cases';

  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Test Cases', exact: true });
  }
}
