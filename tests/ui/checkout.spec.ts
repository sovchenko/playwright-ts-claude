import { createUser, paymentCard } from '../../src/ui/data/user.js';
import type { App } from '../../src/ui/pages/App.js';
import { expect, test } from './fixtures.js';

const PRODUCT = 'Blue Top';

async function addProductAndOpenCart(app: App): Promise<void> {
  await app.home.goto();
  await expect(app.home.hero.heading).toBeVisible();
  await app.home.addFeaturedProductToCart(PRODUCT);
  await app.home.cartModal.viewCart();
  await expect(app.cart.row(PRODUCT)).toBeVisible();
}

async function completeOrder(app: App): Promise<void> {
  const { checkout, payment } = app;
  await expect(checkout.deliveryAddress).toBeVisible();
  await expect(checkout.orderReview).toContainText(PRODUCT);
  await checkout.placeOrder('Please leave at the front door.');
  await payment.pay(paymentCard);
  await expect(payment.orderPlacedMessage).toHaveText('Order Placed!');
  await expect(payment.successMessage).toBeVisible();
}

test.describe('Checkout', () => {
  test('TC14: Place Order: Register while Checkout', async ({ app }) => {
    const user = createUser();
    const { cart, login, signup, home } = app;

    await addProductAndOpenCart(app);
    await cart.proceedToCheckout();
    await cart.checkoutModalRegisterLink.click();

    await login.startSignup(user.name, user.email);
    await signup.fillAccountDetails(user);
    await signup.createAccount();
    await expect(signup.accountCreatedMessage).toHaveText('Account Created!');
    await signup.continueButton.click();
    await expect(home.header.loggedInAs(user.name)).toBeVisible();

    await home.header.cartLink.click();
    await expect(cart.row(PRODUCT)).toBeVisible();
    await cart.proceedToCheckout();
    await app.checkout.expectAddress(app.checkout.deliveryAddress, user);
    await completeOrder(app);

    await app.deleteAccount();
  });

  test('TC15: Place Order: Register before Checkout', async ({ app }) => {
    const user = createUser();

    await app.registerUser(user);
    await expect(app.home.header.loggedInAs(user.name)).toBeVisible();

    await addProductAndOpenCart(app);
    await app.cart.proceedToCheckout();
    await app.checkout.expectAddress(app.checkout.deliveryAddress, user);
    await completeOrder(app);

    await app.deleteAccount();
  });

  test('TC16: Place Order: Login before Checkout', async ({ app, registeredUser }) => {
    await app.login.goto();
    await app.login.login(registeredUser.email, registeredUser.password);
    await expect(app.home.header.loggedInAs(registeredUser.name)).toBeVisible();

    await addProductAndOpenCart(app);
    await app.cart.proceedToCheckout();
    await completeOrder(app);
  });

  test('TC23: Verify address details in checkout page', async ({ app }) => {
    const user = createUser();

    await app.registerUser(user);
    await addProductAndOpenCart(app);
    await app.cart.proceedToCheckout();

    await app.checkout.expectAddress(app.checkout.deliveryAddress, user);
    await app.checkout.expectAddress(app.checkout.billingAddress, user);

    await app.deleteAccount();
  });

  test('TC24: Download Invoice after purchase order', async ({ app, registeredUser }) => {
    await app.login.goto();
    await app.login.login(registeredUser.email, registeredUser.password);
    await addProductAndOpenCart(app);
    await app.cart.proceedToCheckout();
    await completeOrder(app);

    const [download] = await Promise.all([
      app.page.waitForEvent('download'),
      app.payment.downloadInvoiceLink.click(),
    ]);
    expect(download.suggestedFilename()).toMatch(/invoice/i);

    await app.payment.continueButton.click();
    await expect(app.home.hero.heading).toBeVisible();
  });
});
