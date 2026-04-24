

class LoginPage {
  constructor(page) {
    this.page = page;

    this.username = page.locator('#userName');
    this.password = page.locator('#password');
    this.loginBtn = page.locator('#login');
    this.logoutBtn = page.locator('#submit');
    this.profileName = page.locator('#userName-value');
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }

  async isLogoutVisible() {
    return await this.logoutBtn.isVisible();
  }

  async getLoggedInUsername() {
    return await this.profileName.textContent();
  }
}

module.exports = LoginPage;