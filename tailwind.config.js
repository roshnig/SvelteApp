// /** @type {import('tailwindcss').Config} */
// export default {
module.exports = {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	plugins: [
		require('daisyui'),
		require('@tailwindcss/typography'),
		function ({ addUtitities }) {
			addUtitities({
				'.text-shadow-glow-light': { textShadow: '0 0 10px rgba(0, 180, 191, 0.8)' },
				'.text-shadow-glow-dark': { textShadow: '0 0 10px rgba(0, 240, 255, 0.8)' }
			});
		}
	],
	daisyui: {
		darkTheme: 'dark',
		base: true,
		themes: [
			{
				dark: {
					primary: '#002C39',
					'primary-focus': '#047857',
					'primary-content': '#ecfdf5',
					'base-100': '#3d4451',
					'base-200': '#182825',
					'base-300': '#09090b',
					'base-content': '#ebecf0',
					'--custom-bg1': '9, 9, 11',
					'--custom-bg2': '13, 12, 30',
					'--custom-bg3': '33, 98, 112',
					'--table-bg': '#0c0a29',
					'.skelteton': {
						'background-color': '#1e293b'
					}
				}
			},
			{
				light: {
					primary: '#009999',
					'primary-focus': '#b48ead',
					'primary-content': '#000000',
					'base-100': '#d4d7db',
					'base-200': '#e0e3e8',
					'base-300': '#eceff4',
					'base-content': '#00020a',
					'--custom-bg1': '236, 239, 244',
					'--custom-bg2': '229, 233, 240',
					'--custom-bg3': '136, 195, 195',
					'--table-bg': '#f0fcfc',
					'.skelteton': {
						'background-color': '#cbd5e1'
					}
				}
			}
		]
	},
	theme: {
		extend: {
			colors: {
				'custom-bg1': 'rgb(var(--custom-bg1))',
				'custom-bg2': 'rgb(var(--custom-bg2))',
				'custom-bg3': 'rgb(var(--custom-bg3))',
				'table-bg': 'var(--table-bg)'
			}
			// gridTemplateColumns: {
			// 	'tab-content': '1fr 0fr 1fr',
			// 	'model-definition': '1fr 2fr'
			// },
			// boxShadow: {
			// 	progress: '3px 3px 7px inset rgba(0, 0, 0, 0.4)'
			// }
		}
	}
};
