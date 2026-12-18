import { createUser } from '../../src/ui/data/user.js';
import { expect, test } from './fixtures.js';

test.describe('Authentication', () => {
  test('TC1: Register User', async ({ app }) => {
    const user = createUser();
    const { home, login, signup } = app;

    await home.goto();
    await expect(home.hero.heading).toBeVisible();
    await home.header.signupLoginLink.click();
    await expect(login.signupHeading).toBeVisible();

    await login.startSignup(user.name, user.email);
    await expect(signup.accountInfoHeading).toBeVisible();

    await signup.fillAccountDetails(user);
    await signup.createAccount();
    await expect(signup.accountCreatedMessage).toHaveText('Account Created!');
    await signup.continueButton.click();
    await expect(home.header.loggedInAs(user.name)).toBeVisible();

    await home.header.deleteAccountLink.click();
    await expect(signup.accountDeletedMessage).toHaveText('Account Deleted!');
    await signup.continueButton.click();
  });

  test('TC2: Login User with correct email and password', async ({ app, registeredUser }) => {
    const { home, login } = app;

    await home.goto();
    await expect(home.hero.heading).toBeVisible();
    await home.header.signupLoginLink.click();
    await expect(login.loginHeading).toBeVisible();

    await login.login(registeredUser.email, registeredUser.password);
    await expect(home.header.loggedInAs(registeredUser.name)).toBeVisible();

    await home.header.deleteAccountLink.click();
    await expect(app.signup.accountDeletedMessage).toHaveText('Account Deleted!');
  });

  test('TC3: Login User with incorrect email and password', async ({ app }) => {
    const { home, login } = app;

    await home.goto();
    await expect(home.hero.heading).toBeVisible();
    await home.header.signupLoginLink.click();
    await expect(login.loginHeading).toBeVisible();

    await login.login('nobody.' + Date.now() + '@example.com', 'wrong-password');
    await expect(login.loginError).toHaveText('Your email or password is incorrect!');
  });

  test('TC4: Logout User', async ({ app, registeredUser }) => {
    const { home, login } = app;

    await home.goto();
    await home.header.signupLoginLink.click();
    await login.login(registeredUser.email, registeredUser.password);
    await expect(home.header.loggedInAs(registeredUser.name)).toBeVisible();

    await home.header.logoutLink.click();
    await expect(login.loginHeading).toBeVisible();
    await expect(app.page).toHaveURL(/\/login/);
  });

  test('TC5: Register User with existing email', async ({ app, registeredUser }) => {
    const { home, login } = app;

    await home.goto();
    await home.header.signupLoginLink.click();
    await expect(login.signupHeading).toBeVisible();

    await login.startSignup(registeredUser.name, registeredUser.email);
    await expect(login.signupError).toHaveText('Email Address already exist!');
  });
});
