import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class HeroSlider extends BaseComponent {
  readonly heading: Locator;
  readonly subHeading: Locator;
  readonly testCasesButton: Locator;
  readonly apiListButton: Locator;
  readonly previousArrow: Locator;
  readonly nextArrow: Locator;

  constructor(page: Page) {
    super(page.locator('#slider'));
    this.heading = this.root.locator('.item.active').getByRole('heading', { level: 1 }).first();
    this.subHeading = this.root.locator('.item.active').getByRole('heading', { level: 2 }).first();
    this.testCasesButton = this.root.getByRole('link', { name: 'Test Cases' });
    this.apiListButton = this.root.getByRole('link', { name: 'APIs list for practice' });
    this.previousArrow = this.root.locator('.left.control-carousel');
    this.nextArrow = this.root.locator('.right.control-carousel');
  }
}
