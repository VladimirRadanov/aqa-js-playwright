import { test, expect } from "@playwright/test";
import { RegistrationUtils } from "../../src/utils/RegistrationUtils.spec";
import { HelperFunctions } from "../../src/utils/HelperFunctions.spec";
import { RegistrationPage } from "../../src/pages/RegistrationPage.spec";

const createdEmail = RegistrationUtils.randomizeEmail();
const enterValueInField = HelperFunctions.enterField;
const checkEmptyField = HelperFunctions.checkEmptyField;

test.describe("Registration Actions", () => {
  /** @type {import('@playwright/test').Page} */
  let page;
  let registrationPageObject;

  test.beforeEach(async ({ page: testPage }) => {
    page = testPage;
    registrationPageObject = new RegistrationPage(testPage);
    await registrationPageObject.open();
  });

  test.describe("Registration name validation", () => {
    test("shows a required error for an empty name", async () => {
      await checkEmptyField(registrationPageObject.getSignUpNameField());
      await expect(
        registrationPageObject.getSignUpNameValidationErrorMessage(),
      ).toContainText("Name required");
    });

    test("shows an invalid error when the name contains non-English letters", async () => {
      await enterValueInField(registrationPageObject.getSignUpNameField(), "John1");
      await expect(
        registrationPageObject.getSignUpNameValidationErrorMessage(),
      ).toContainText(
        "Name is invalid",
      );
    });

    test("shows a length error when the trimmed name is shorter than 2 characters or larger 20 characters", async () => {
      await enterValueInField(registrationPageObject.getSignUpNameField(), "   A   ");
      await expect(registrationPageObject.getValidationErrorMessage()).toContainText(
        "Name has to be from 2 to 20 characters long",
      );

      await enterValueInField(registrationPageObject.getSignUpNameField(), "A".repeat(21));
      await expect(registrationPageObject.getValidationErrorMessage()).toContainText(
        "Name has to be from 2 to 20 characters long",
      );
    });

    test("shows a red border when the name is invalid", async () => {
      await enterValueInField(registrationPageObject.getSignUpNameField(), "John1");
      await expect(registrationPageObject.getSignUpNameField()).toHaveCSS(
        "border-bottom-color",
        "rgb(220, 53, 69)",
      );
    });
  });

  test.describe("Registration last name validation", () => {
    test("shows a required error for an empty last name", async () => {
      await checkEmptyField(registrationPageObject.getSignUpLastNameField());
      await expect(registrationPageObject.getValidationErrorMessage()).toContainText(
        "Last name required",
      );
    });

    test("shows an invalid error when the last name contains non-English letters", async () => {
      await enterValueInField(registrationPageObject.getSignUpLastNameField(), "Doe1");
      await expect(registrationPageObject.getValidationErrorMessage()).toContainText(
        "Last name is invalid",
      );
    });

    test("shows a length error when the trimmed last name is shorter than 2 characters or longer than 20 characters", async () => {
      await enterValueInField(registrationPageObject.getSignUpLastNameField(), "   D   ");
      await expect(registrationPageObject.getValidationErrorMessage()).toContainText(
        "Last name has to be from 2 to 20 characters long",
      );

      await enterValueInField(registrationPageObject.getSignUpLastNameField(), "D".repeat(21));
      await expect(registrationPageObject.getValidationErrorMessage()).toContainText(
        "Last name has to be from 2 to 20 characters long",
      );
    });

    test("shows a red border when the last name is invalid", async () => {
      await enterValueInField(registrationPageObject.getSignUpLastNameField(), "Doe1");
      await expect(registrationPageObject.getSignUpLastNameField()).toHaveCSS(
        "border-bottom-color",
        "rgb(220, 53, 69)",
      );
    });
  });

  test.describe("Registration email validation", () => {
    test("shows an incorrect error for an invalid email", async () => {
      await enterValueInField(registrationPageObject.getSignUpEmailField(), "invalid-email");
      await expect(registrationPageObject.getValidationErrorMessage()).toContainText(
        "Email is incorrect",
      );
    });

    test("shows a required error for an empty email", async () => {
      await checkEmptyField(registrationPageObject.getSignUpEmailField());
      await expect(registrationPageObject.getValidationErrorMessage()).toContainText(
        "Email required",
      );
    });

    test("shows a red border when the email is invalid", async () => {
      await enterValueInField(registrationPageObject.getSignUpEmailField(), "invalid-email");
      await expect(registrationPageObject.getSignUpEmailField()).toHaveCSS(
        "border-bottom-color",
        "rgb(220, 53, 69)",
      );
    });
  });

  test.describe("Registration password validation", () => {
    test("shows a policy error for a password that does not meet the requirements", async () => {
      await enterValueInField(registrationPageObject.getSignUpPasswordField(), "password");
      await expect(registrationPageObject.getValidationErrorMessage()).toContainText(
        "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
      );
    });

    test("shows a required error for an empty password", async () => {
      await checkEmptyField(registrationPageObject.getSignUpPasswordField());
      await expect(registrationPageObject.getValidationErrorMessage()).toContainText(
        "Password required",
      );
    });

    test("shows a red border when the password is invalid", async () => {
      await enterValueInField(registrationPageObject.getSignUpPasswordField(), "password");
      await expect(registrationPageObject.getSignUpPasswordField()).toHaveCSS(
        "border-bottom-color",
        "rgb(220, 53, 69)",
      );
    });
  });

  test.describe("Registration re-enter password validation", () => {
    test("shows an error when the passwords do not match", async () => {
      await enterValueInField(registrationPageObject.getSignUpPasswordField(), "Password1");
      await enterValueInField(registrationPageObject.getSignUpRepeatPasswordField(), "Password2");

      await expect(registrationPageObject.getValidationErrorMessage()).toContainText(
        "Passwords do not match",
      );
    });

    test("shows a required error for an empty re-enter password field", async () => {
      await checkEmptyField(registrationPageObject.getSignUpRepeatPasswordField());
      await expect(registrationPageObject.getValidationErrorMessage()).toContainText(
        "Re-enter password required",
      );
    });

    test("shows a red border when the passwords do not match", async () => {
      await enterValueInField(registrationPageObject.getSignUpPasswordField(), "Password1");
      await enterValueInField(registrationPageObject.getSignUpRepeatPasswordField(), "Password2");

      await expect(registrationPageObject.getSignUpRepeatPasswordField()).toHaveCSS(
        "border-bottom-color",
        "rgb(220, 53, 69)",
      );
    });
  });

  test.describe("Registration button", () => {
    test("is disabled when registration data is incorrect", async () => {
      const registerButton = registrationPageObject.getRegisterButton();
      await expect(registerButton).toBeDisabled();

      await enterValueInField(registrationPageObject.getSignUpNameField(), "John");
      await enterValueInField(registrationPageObject.getSignUpLastNameField(), "Doe");
      await enterValueInField(registrationPageObject.getSignUpEmailField(), "invalid-email");
      await enterValueInField(registrationPageObject.getSignUpPasswordField(), "Password1");
      await enterValueInField(registrationPageObject.getSignUpRepeatPasswordField(), "Password1");

      await expect(registerButton).toBeDisabled();
    });

    test("creates a new user when valid registration data is submitted", async () => {
      await enterValueInField(registrationPageObject.getSignUpNameField(), "John");
      await enterValueInField(registrationPageObject.getSignUpLastNameField(), "Doe");
      await enterValueInField(registrationPageObject.getSignUpEmailField(), createdEmail);
      await enterValueInField(registrationPageObject.getSignUpPasswordField(), "Password1");
      await enterValueInField(registrationPageObject.getSignUpRepeatPasswordField(), "Password1");

      const registerButton = registrationPageObject.getRegisterButton();
      await expect(registerButton).toBeEnabled();
      await registerButton.click();

      await expect(page).toHaveURL(/\/panel\/garage/);

      // Log out so the next test starts from an unauthenticated state
      await registrationPageObject.getMyProfileButton().click();
      await registrationPageObject.getLogoutButton().click();
      await expect(page).toHaveURL(/\/$/);
      console.log(`Created user with email: ${createdEmail}`);
    });
  });

  test.describe("UI login with a registered account", () => {
    test("logs in using the UI form", async () => {
      // Navigate fresh to close the Sign up modal opened by beforeEach
      await registrationPageObject.openSignInForm();
      await registrationPageObject.getSignInEmailField().fill(createdEmail);
      await registrationPageObject.getSignInPasswordField().fill("Password1");
      await registrationPageObject.getLoginButton().click();

      await expect(page).toHaveURL(/\/panel\/garage/);
    });
  });
});
