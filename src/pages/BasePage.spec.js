export class BasePage {
  constructor(page, url = "/") {
    this.page = page;
    this.url = url;
  }

  async open(url = this.url) {
    await this.page.goto(url);
  }
}