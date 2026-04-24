



class FramesPage {
  constructor(page) {
    this.page = page;

    this.frame = page.frameLocator('#frame1');
    this.heading = this.frame.locator('#sampleHeading');
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async getFrameHeadingText() {
    await this.heading.waitFor({ state: 'visible' });
    const text = await this.heading.textContent();
    return text?.trim();
  }
}

module.exports = FramesPage;