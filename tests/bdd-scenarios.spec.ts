import { test, expect, Locator } from '@playwright/test';

test.describe('Module 3: BDD UI Automation Scenarios', () => {

  test('Scenario 1: Validate Page Title and Heading', async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle('Example Domain');
    await expect(page.locator('h1')).toHaveText('Example Domain');
  });

  test('Scenario 2: Validate Form Input and Authentication', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    await page.locator('#username').fill('tomsmith');
    await page.locator('#password').fill('SuperSecretPassword!');
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
  });

  test('Scenario 3: Validate Checkbox Toggle Interaction', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    const firstCheckbox: Locator = page.locator('form#checkboxes input[type="checkbox"]').first();
    await firstCheckbox.check();
    await expect(firstCheckbox).toBeChecked();
  });

  test('Scenario 4: Validate Dynamic Element Visibility', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
    await page.locator('button', { hasText: 'Start' }).click();
    const finishText: Locator = page.locator('#finish h4');
    await expect(finishText).toBeVisible({ timeout: 10000 });
    await expect(finishText).toHaveText('Hello World!');
  });

});