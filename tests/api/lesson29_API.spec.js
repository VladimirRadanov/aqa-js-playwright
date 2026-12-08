import { expect, test } from "@playwright/test";
import { RegistrationPage } from "../../src/pages/RegistrationPage.spec";
import { GaragePage } from "../../src/pages/GaragePage.spec";

test.describe("Lesson 29 Interceptor", () => {
  test.beforeEach(async ({ page }) => {
    const registrationPage = new RegistrationPage(page);
    await registrationPage.open();
    await registrationPage.openSignInForm();
    await registrationPage
      .getSignInEmailField()
      .fill("user1796579956874@example.com");
    await registrationPage.getSignInPasswordField().fill("Password1");
    await registrationPage.getLoginButton().click();
    await expect(registrationPage.page).toHaveURL(/\/panel\/garage/);
  });

  test("intercept user name in the profile", async ({ page }) => {
    const garegePage = new GaragePage(page);
    await garegePage.getProfileSideMenuButton().click();
    await garegePage.getProfileSideMenuButton().click();
    await garegePage.getProfileSideMenuButton().click();
    await expect(page).toHaveURL(/\/panel\/profile/);
    await expect(garegePage.getProfileName()).toHaveText("John Doe");

    await page.route("**/api/users/profile", async (route) => {
      const response = await route.fetch();
      const profile = await response.json();
      profile.data.name = "Stanislav";
      profile.data.lastName = "Taran";
      await route.fulfill({ response, json: profile });
    });

    // await page.reload();
    await garegePage.page.reload();
    await expect(garegePage.getProfileName()).toHaveText("Stanislav Taran");
  });
});

test.describe("Car API", () => {
  test.beforeEach(async ({ request }) => {
    const response = await request.post("/api/auth/signin", {
      data: {
        email: "user1796579956874@example.com",
        password: "Password1",
        remember: false,
      },
    });
    expect(response.status()).toBe(200);
  });

  test("positive - add car to garage", async ({ request }) => {
    const response = await request.post("/api/cars", {
      data: {
        carBrandId: 1,
        carModelId: 1,
        mileage: 122,
      },
    });
    const body = await response.json();
    expect(response.status()).toBe(201);
    expect(body.status).toBe("ok");
    expect(body.data).toMatchObject({
      carBrandId: 1,
      carModelId: 1,
      initialMileage: 122,
      mileage: 122,
      brand: "Audi",
      model: "TT",
    });
  });

  test("negative - reject car with invalid parameters", async ({ request }) => {
    const response = await request.post("/api/cars", {
      data: {
        carBrandId: 1,
        carModelId: 1,
        test: -1,
      },
    });

    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.status).toBe("error");
  });

});
