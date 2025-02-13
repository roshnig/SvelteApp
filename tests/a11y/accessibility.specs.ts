import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright'; // this is for accessibilty checks

test.describe('@a11y testing', () => {
	test('should automatically detect any accessibility issues', async ({ page }) => {
		await page.goto('/');
		// await expect(page).toHaveTitle(/ShoppingCart/);
		const results = await new AxeBuilder({ page }).analyze();
		expect(results.violations).toEqual([]); //if there is violations, it will show in results and test will fail
	});
});

//this test will run automatically before all e2e tests to check any accessibility issue in code
