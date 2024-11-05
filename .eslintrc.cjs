/** @type {import('eslint').Linter.Config} */
module.exports = {
	root: true,
	extends: [
		'eslint:recommended',
		'prettier',
		'plugin:svelte/recommended',
		'plugin:storybook/recommended'
	],
	parserOptions: {
		sourceType: 'module',
		ecmaVersion: 2020,
		extraFilesExtensions: ['.svelte']
	},
	env: {
		browser: true,
		es2017: true,
		node: true
	}
};
