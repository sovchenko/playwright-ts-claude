import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class HeaderNav extends BaseComponent {
  readonly logo: Locator;
  readonly homeLink: Locator;
  readonly productsLink: Locator;
  readonly cartLink: Locator;
  readonly signupLoginLink: Locator;
  readonly testCasesLink: Locator;
  readonly apiTestingLink: Locator;
  readonly videoTutorialsLink: Locator;
  readonly contactUsLink: Locator;
  readonly logoutLink: Locator;
  readonly deleteAccountLink: Locator;

  constructor(page: Page) {
    super(page.locator('#header'));
    this.logo = this.root.getByRole('link', { name: 'Website for automation practice' });
    this.homeLink = this.root.getByRole('link', { name: 'Home' });
    this.productsLink = this.root.getByRole('link', { name: 'Products' });
    this.cartLink = this.root.getByRole('link', { name: 'Cart' });
    this.signupLoginLink = this.root.getByRole('link', { name: 'Signup / Login' });
    this.testCasesLink = this.root.getByRole('link', { name: 'Test Cases' });
    this.apiTestingLink = this.root.getByRole('link', { name: 'API Testing' });
    this.videoTutorialsLink = this.root.getByRole('link', { name: 'Video Tutorials' });
    this.contactUsLink = this.root.getByRole('link', { name: 'Contact us' });
    this.logoutLink = this.root.getByRole('link', { name: 'Logout' });
    this.deleteAccountLink = this.root.getByRole('link', { name: 'Delete Account' });
  }

  loggedInAs(name: string): Locator {
    return this.root.getByText(`Logged in as ${name}`);
  }
}
