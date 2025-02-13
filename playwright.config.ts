import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
	testDir: 'tests',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 2 : 0,
	workers: process.env.CI ? 1 : undefined,
	reporter: 'html',
	use: {
		baseURL: 'http://localhost:3001',
		testIdAttribute: 'data-test',
		trace: 'on-first-retry',
		navigationTimeout: 60000
	},
	timeout: 60000,
	webServer: {
		command: 'MSW_ENABLED=true npm run dev', //npm run build && npm run preview
		port: 3001,
		reuseExistingServer: !process.env.CI,
		timeout: 120 * 1000
	},
	globalSetup: './tests/globalSetup.ts',
	testMatch: 'tests/**/*.ts',
	projects: [
		{ name: 'chromium', use: { ...devices['Desktop Chrome'] } },
		{ name: 'firefox', use: { ...devices['Desktop Firefox'] } }
	]
});
