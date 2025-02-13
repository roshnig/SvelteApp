import { expect, test } from '@playwright/test';
import fs from 'fs';

test.describe('Header tests', () => {
	test.beforeEach(async ({ context, page }) => {
		//read saved cookies for admin role user
		const cookies = JSON.parse(fs.readFileSync('tests/authCookies/admin.json', 'utf8'));
		//set cookies in browser context
		await context.addCookies(cookies);
		//navigate to dashboard or any page where you want to perform tests
		await page.goto('http://localhost:3001');
	});

	test('home page has title', async ({ page }) => {
		await expect(page).toHaveTitle(/Shopping Cart/);
	});

	test('user management should be visible for admin role', async ({ page }) => {
		await page.getByTestId('profile-button').isVisible(); //on login page this btn will not be there but on dashboard it should
		await page.getByTestId('profile-button').click({ timeout: 90000 }); //if taking too much time, you can overwrite default time here
		await page.getByTestId('profile-dropdown-items').isVisible();
		await expect(page.locator('data-test=profile-dropdown-items'), 'ul>li').toContainText(
			'Profile Settings User Management Logout'
		);
	});
});
