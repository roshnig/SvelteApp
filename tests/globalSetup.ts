import { chromium, type FullConfig } from '@playwright/test';
import fs from 'fs';

export default async function globalSetup(config: FullConfig) {
	const browser = await chromium.launch();

	//*** log in as analyst role and store cookies (authCookies/analyst.json) in a file to use in e2e tests
	const analystContext = await browser.newContext();
	const analystPage = await analystContext.newPage();
	//login as analyst role
	await analystPage.goto('http://localhost:3001/login');
	await analystPage.locator('[data-test="username"]').click();
	await analystPage.locator('[data-test="username"]').fill('testanalyst'); //we have faked generated token for this user mocks/handlers/users.ts - we have 2 fake users for them token can be generated
	await analystPage.locator('[data-test="password"]').click();
	await analystPage.locator('[data-test="password"]').fill('Password1!');
	await analystPage.getByRole('button', { name: 'LOGIN' }).click();
	await analystPage.waitForURL('http://localhost:3001/'); //dashboard page url - by the time cookies will be generated
	//get and save cookies for this user in file - everytime when run test, this file will be generated with new cookie info
	const analystCookies = await analystContext.cookies(); //reading cookies from browser context
	fs.writeFileSync('tests/authCookies/analyst.json', JSON.stringify(analystCookies, null, 2)); //storing cookies in this file

	//*** log in as admin role and store cookies (authCookies/admin.json) in a file to use in e2e tests
	const adminContext = await browser.newContext();
	const adminPage = await adminContext.newPage();
	//login as admin role
	await adminPage.goto('http://localhost:3001/login');
	await adminPage.locator('[data-test="username"]').click();
	await adminPage.locator('[data-test="username"]').fill('testadmin'); //we have faked generated token for this user mocks/handlers/users.ts - we have 2 fake users for them token can be generated
	await adminPage.locator('[data-test="password"]').click();
	await adminPage.locator('[data-test="password"]').fill('Password1!');
	await adminPage.getByRole('button', { name: 'LOGIN' }).click();
	await adminPage.waitForURL('http://localhost:3001/'); //dashboard page url - by the time cookies will be generated
	//get and save cookies for this user in file - everytime when run test, this file will be generated with new cookie info
	const adminCookies = await adminContext.cookies(); //reading cookies from browser context
	fs.writeFileSync('tests/authCookies/admin.json', JSON.stringify(adminCookies, null, 2)); //storing cookies in this file

	//save  cookies for other roles as required then later use them inside tests inside beforeEach test

	await browser.close();
}
