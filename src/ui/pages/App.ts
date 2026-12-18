import type { Page } from '@playwright/test';
import { CartPage } from './CartPage.js';
import { CheckoutPage } from './CheckoutPage.js';
import { ContactUsPage } from './ContactUsPage.js';
import { HomePage } from './HomePage.js';
import { LoginPage } from './LoginPage.js';
import { PaymentPage } from './PaymentPage.js';
import { ProductDetailPage } from './ProductDetailPage.js';
import { ProductsPage } from './ProductsPage.js';
import { SignupPage } from './SignupPage.js';
import { TestCasesPage } from './TestCasesPage.js';
import type { UserData } from '../data/user.js';

/** Aggregates every page object so specs only need a single fixture. */
export class App {
  readonly home: HomePage;
  readonly login: LoginPage;
  readonly signup: SignupPage;
  readonly products: ProductsPage;
  readonly productDetail: ProductDetailPage;
  readonly cart: CartPage;
  readonly checkout: CheckoutPage;
  readonly payment: PaymentPage;
  readonly contactUs: ContactUsPage;
  readonly testCases: TestCasesPage;

  constructor(readonly page: Page) {
    this.home = new HomePage(page);
    this.login = new LoginPage(page);
    this.signup = new SignupPage(page);
    this.products = new ProductsPage(page);
    this.productDetail = new ProductDetailPage(page);
    this.cart = new CartPage(page);
    this.checkout = new CheckoutPage(page);
    this.payment = new PaymentPage(page);
    this.contactUs = new ContactUsPage(page);
    this.testCases = new TestCasesPage(page);
  }

  /** Registers a new account through the UI and leaves the user logged in. */
  async registerUser(user: UserData): Promise<void> {
    await this.login.goto();
    await this.login.startSignup(user.name, user.email);
    await this.signup.fillAccountDetails(user);
    await this.signup.createAccount();
    await this.signup.accountCreatedMessage.waitFor();
    await this.signup.continueButton.click();
  }

  async logout(): Promise<void> {
    await this.home.header.logoutLink.click();
  }

  async deleteAccount(): Promise<void> {
    await this.home.header.deleteAccountLink.click();
    await this.signup.accountDeletedMessage.waitFor();
    await this.signup.continueButton.click();
  }
}
