


class SelectMenuPage {
  constructor(page) {
    this.page = page;

    this.oldDropdown = page.locator('#oldSelectMenu');
    this.customDropdown = page.locator('#withOptGroup');
    this.dropdownOptions = page.locator('.css-26l3qy-menu');
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async selectOldDropdown(value) {
    await this.oldDropdown.selectOption(value);
  }

  async getOldDropdownValue() {
    return await this.oldDropdown.inputValue();
  }

  async selectCustomDropdown(optionText) {
    await this.customDropdown.click();
    await this.dropdownOptions.waitFor();
    await this.dropdownOptions.getByText(optionText).click();
  }

  async getCustomDropdownText() {
    return await this.customDropdown.textContent();
  }
}

module.exports = SelectMenuPage;