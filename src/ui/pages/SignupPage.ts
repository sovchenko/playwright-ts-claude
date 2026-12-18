import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';
import type { UserData } from '../data/user.js';

export class SignupPage extends BasePage {
  protected readonly path = '/signup';

  readonly accountInfoHeading: Locator;
  readonly accountCreatedMessage: Locator;
  readonly accountDeletedMessage: Locator;
  readonly continueButton: Locator;
  private readonly createAccountButton: Locator;

  constructor(page: Page) {
    super(page);
    this.accountInfoHeading = page.getByText('Enter Account Information', { exact: true });
    this.accountCreatedMessage = page.locator('[data-qa="account-created"]');
    this.accountDeletedMessage = page.locator('[data-qa="account-deleted"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');
  }

  async fillAccountDetails(user: UserData): Promise<void> {
    const qa = (id: string) => this.page.locator(`[data-qa="${id}"]`);
    await this.page.locator(user.title === 'Mr' ? '#id_gender1' : '#id_gender2').check();
    await qa('password').fill(user.password);
    await qa('days').selectOption(user.birthDay);
    await qa('months').selectOption({ label: user.birthMonth });
    await qa('years').selectOption(user.birthYear);
    await this.page.locator('#newsletter').check();
    await this.page.locator('#optin').check();
    await qa('first_name').fill(user.firstName);
    await qa('last_name').fill(user.lastName);
    await qa('company').fill(user.company);
    await qa('address').fill(user.address);
    await qa('address2').fill(user.address2);
    await qa('country').selectOption(user.country);
    await qa('state').fill(user.state);
    await qa('city').fill(user.city);
    await qa('zipcode').fill(user.zipcode);
    await qa('mobile_number').fill(user.mobile);
  }

  async createAccount(): Promise<void> {
    await this.createAccountButton.click();
  }
}
