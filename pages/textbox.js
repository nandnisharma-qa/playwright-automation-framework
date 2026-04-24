


class TextBoxPage {
  constructor(page) {
    this.page = page;

    this.fullName = page.getByPlaceholder('Full Name');
    this.email = page.getByPlaceholder('name@example.com');
    this.currentAddress = page.getByPlaceholder('Current Address');
    this.permanentAddress = page.locator('#permanentAddress');
    this.submitBtn = page.getByRole('button', { name: 'Submit' });

    this.outputName = page.locator('#name');
    this.outputEmail = page.locator('#email');
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async fillTextBoxForm(name, email, currAddr, permAddr) {
    await this.fullName.fill(name);
    await this.email.fill(email);
    await this.currentAddress.fill(currAddr);
    await this.permanentAddress.fill(permAddr);
  }

  async submitTextBoxForm() {
    await this.submitBtn.scrollIntoViewIfNeeded();
    await this.submitBtn.click();
  }

  async getSubmittedName() {
    return await this.outputName.textContent();
  }

  async getSubmittedEmail() {
    return await this.outputEmail.textContent();
  }
}

module.exports = TextBoxPage;