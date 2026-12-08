import { BasePage } from './BasePage.spec';

export class GaragePage extends BasePage {
  constructor(page: any) {
    super(page, '/panel/garage');
  }

  getMyProfileButton() {
    return this.page.getByRole("button", { name: "My profile" });
  }

  getProfileSideMenuButton() {
    return this.page.locator("a.sidebar_btn[href='/panel/profile']");
  }

  getProfileDropdownButton() {
    return this.page.locator("a.dropdown-item[href='/panel/profile']");
  }

  getProfileName() {
    return this.page.locator("p.profile_name.display-4");
  }

}