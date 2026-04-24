


const { test, expect } = require('@playwright/test');
const NestedFramesPage = require('../pages/nestedframes');

test.describe('Nested Frames Functionality', () => {

  test('Verify text inside parent and child frames', async ({ page }) => {
    const nestedFrames = new NestedFramesPage(page);

    // Navigate to Nested Frames page
    await nestedFrames.goto('https://demoqa.com/nestedframes');

    // Verify URL
    await expect(page).toHaveURL(/nestedframes/);

    // Get text from parent frame
    const parentText = await nestedFrames.getParentFrameText();

    // Get text from child frame
    const childText = await nestedFrames.getChildFrameText();

    // Validate frame contents
    await expect(parentText).toContain('Parent frame');
    await expect(childText).toContain('Child Iframe');
  });

});