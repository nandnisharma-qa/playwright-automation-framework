


const { test, expect } = require('@playwright/test');
const SelectMenuPage = require('../pages/selectmenu');

test.describe('Dropdown Functionality', () => {

  test('Verify user can select values from both dropdowns', async ({ page }) => {
    const dropdown = new SelectMenuPage(page);

    // Navigate to Select Menu page
    await dropdown.goto('https://demoqa.com/select-menu');

    // Select value from standard dropdown
    await dropdown.selectOldDropdown('red');
    const oldValue = await dropdown.getOldDropdownValue();

    // Validate selected value
    await expect(oldValue).toBe('red');

    // Select value from custom dropdown
    await dropdown.selectCustomDropdown('Group 1, option 2');
    const customValue = await dropdown.getCustomDropdownText();

    // Validate selected option text
    await expect(customValue).toContain('Group 1, option 2');
  });

});