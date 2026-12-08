import { expect } from '@playwright/test';
import { BasePage } from './BasePage.spec';

export class RegistrationPage extends BasePage {
  constructor(page) {
    super(page, '/signup');
  }

  async open(url = "/") {
    await this.page.goto(url);
    await this.getSignUpButton().click();
    await expect(this.getSignUpNameField()).toBeVisible();
    return this.page;
  }

  getSignUpButton() {
    return this.page.getByRole("button", { name: "Sign up" });
  }

  getSignUpNameField() {
    return this.page.locator("#signupName");
  }

  getSignUpLastNameField() {
    return this.page.locator("#signupLastName");
  }

  getSignUpEmailField() {
    return this.page.locator("#signupEmail");
  }

  getSignUpPasswordField() {
    return this.page.locator("#signupPassword");
  }

  getSignUpRepeatPasswordField() {
    return this.page.locator("#signupRepeatPassword");
  }

  getValidationErrorMessage() {
    return this.page.locator("div.invalid-feedback p");
  }

  getSignUpNameValidationErrorMessage() {
    return this.getValidationErrorMessage();
  }

  getRegisterButton() {
    return this.page.getByRole("button", { name: "Register" });
  }

  async openSignInForm() {
    await this.page.goto("/");
    await this.getSignInButton().click();
  }

  getSignInButton() {
    return this.page.getByRole("button", { name: "Sign In" });
  }

  getSignInEmailField() {
    return this.page.locator("#signinEmail");
  }

  getSignInPasswordField() {
    return this.page.locator("#signinPassword");
  }

  getLoginButton() {
    return this.page.getByRole("button", { name: "Login" });
  }

  getMyProfileButton() {
    return this.page.getByRole("button", { name: "My profile" });
  }

  getLogoutButton() {
    return this.page.getByRole("button", { name: "Logout" });
  }

  getProfileSideMenuButton() {
    return this.page.locator('[routerlink="profile"]');
  }
  
}