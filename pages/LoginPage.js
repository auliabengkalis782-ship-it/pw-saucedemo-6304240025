// Page Object: membungkus locator & aksi halaman login
export class LoginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error = page.getByTestId('error');
  }

 async goto() {
  await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  await this.username.waitFor({ state: 'visible' });
}

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click({ noWaitAfter: true });
  }
}
