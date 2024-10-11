import type { StorybookConfig } from '@storybook/sveltekit';

const config: StorybookConfig = {
	// stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|ts|svelte)'],
	//stories: ['../src/lib/component/**/*.stories.@(js |jsx|ts|tsx|svelte)'], //in our proj
	stories: ['../src/**/*.stories.@(js |jsx|ts|tsx|svelte)'],
	addons: [
		'@storybook/addon-svelte-csf',
		'@storybook/addon-links',
		'@storybook/addon-essentials',
		'@chromatic-com/storybook',
		'@storybook/addon-interactions'
	],
	framework: {
		name: '@storybook/sveltekit',
		options: {}
	},
	docs: {}
};
export default config;
