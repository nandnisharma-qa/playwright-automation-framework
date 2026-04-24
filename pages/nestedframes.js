



class NestedFramesPage {
  constructor(page) {
    this.page = page;

    this.parentFrame = page.frameLocator('#frame1');
    this.childFrame = this.parentFrame.frameLocator('iframe');

    this.parentBody = this.parentFrame.locator('body');
    this.childParagraph = this.childFrame.locator('p');
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async getParentFrameText() {
    await this.parentBody.waitFor({ state: 'visible' });
    const text = await this.parentBody.textContent();
    return text?.trim();
  }

  async getChildFrameText() {
    await this.childParagraph.waitFor({ state: 'visible' });
    const text = await this.childParagraph.textContent();
    return text?.trim();
  }
}

module.exports = NestedFramesPage;