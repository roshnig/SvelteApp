import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, configDefaults } from 'vitest/config';
import { svelteTesting } from '@testing-library/svelte/vite';

export default defineConfig({
	plugins: [sveltekit(), svelteTesting()],
	test: {
		coverage: {
			reporter: ['text', 'json', 'html'],
			provider: 'v8',
			include: ['src/**/*.ts', 'src/**/*.svelte'],
			exclude: ['src/**/*.stories.svelte', 'src/**/*.test.ts'],
			thresholds: {
				statements: 80,
				branches: 80,
				functions: 80,
				lines: 80
			}
		},
		environment: 'jsdom',
		globals: true,
		setupFiles: ['./vitest-setup.js'],
		include: ['src/**/*.{test,spec}.{js,ts}'],
		exclude: [...configDefaults.exclude, 'tests'],
		server: {
			// dep: {
			// 	inline: ['vitest-canvas-mock']
			// }
		}
	},
	server: {
		host: true,
		port: 3302
	}
});
