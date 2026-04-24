

const { test, expect } = require('@playwright/test');
const FramesPage = require('../pages/iframe');

test.describe('Iframe Functionality', () => {

  test('Verify iframe heading content', async ({ page }) => {
    const framesPage = new FramesPage(page);

    // Navigate to Frames page
    await framesPage.goto('https://demoqa.com/frames');

    // Verify page loaded successfully
    await expect(page).toHaveURL(/frames/);
    await expect(page.getByRole('heading', { name: 'Frames' })).toBeVisible();

    // Fetch heading text from iframe
    const frameText = await framesPage.getFrameHeadingText();

    // Validate iframe content
    await expect(frameText).toContain('This is a sample page');
  });

});