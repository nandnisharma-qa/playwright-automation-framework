



const { test, expect } = require('@playwright/test');
const TextBoxPage = require('../pages/textbox');

test.describe('Text Box Form Functionality', () => {

  test('Verify user can submit text box form successfully', async ({ page }) => {
    const form = new TextBoxPage(page);

    // Navigate to Text Box page
    await form.goto('https://demoqa.com/text-box');

    // Fill all required fields in the form
    await form.fillTextBoxForm(
      'Nandni Sharma',
      'nandni@test.com',
      'Indore',
      'Bhopal'
    );

    // Submit the form
    await form.submitTextBoxForm();

    // Capture submitted values
    const name = await form.getSubmittedName();
    const email = await form.getSubmittedEmail();

    // Validate submitted data
    await expect(name).toContain('Nandni Sharma');
    await expect(email).toContain('nandni@test.com');
  });

});