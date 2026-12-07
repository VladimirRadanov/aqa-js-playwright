import { BasePage } from './BasePage.spec';

export class GaragePage extends BasePage {
  constructor(page: any) {
    super(page, '/panel/garage');
  }

  getMyProfileButton() {
    return this.page.getByRole("button", { name: "My profile" });
  }
}