/** @type {import('tailwindcss').Config} */
export default {
	//module.exports = {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	plugins: [
		require('daisyui'),
		require('@tailwindcss/typography')
		// function ({ addUtitities }) {
		// 	addUtitities({
		// 		'.text-shadow-glow-light': { textShadow: '0 0 10px rgba(0, 180, 191, 0.8)' },
		// 		'.text-shadow-glow-dark': { textShadow: '0 0 10px rgba(0, 240, 255, 0.8)' }
		// 	});
		// }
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
					secondary: '#01657A',
					'secondary-focus': '#bd0091',
					'secondary-content': '#ffffff',
					accent: '#37cdbe',
					'accent-focus': '#2aa79b',
					'accent-content': '#ffffff',
					neutral: '#0a0a0a',
					'neutral-focus': '#16181d',
					'neutral-content': '#ffffff',
					success: '#87d039',
					warning: '#facc15',
					error: '#ff6f6f',
					'base-100': '#3d4451',
					'base-200': '#182825',
					'base-300': '#09090b',
					'base-content': '#ebecf0',
					'info-content': '#00f0ff',
					'--custom-bg1': '9, 9, 11',
					'--custom-bg2': '13, 12, 30',
					'--custom-bg3': '33, 98, 112',
					'--custom-text-hover': '#06d6a0',
					'--input-active-border': '#ecfdf5',
					'--input-active-bg': '#3d4451',
					'--input-border': '#182825',
					'--input-bg': '#182825',
					'--table-bg': '#0c0a29',
					'--header-text-color': '#faf9f6',
					'.skelteton': {
						'background-color': '#1e293b'
					},
					'.btn': {
						'border-radius': '6px',
						'font-weight': '400'
					},
					'.btn-xs': {
						height: '1.25rem',
						'min-height': '1.25rem'
					},
					'.btn-sm': {
						height: '1.75rem',
						'min-height': '1.75rem'
					},
					'.btn-md': {
						height: '2.25rem',
						'min-height': '2.25rem',
						'min-width': '10rem'
					},
					'.btn-lg': {
						height: '3rem',
						'min-height': '3rem',
						'min-width': '15rem'
					},
					'.btn:hover': {
						'box-shadow': '0.5px 0.5px 2px  #002c39, 0 0 10px #e4e4e7 0 0 5px #e4e4e7',
						transition: 'background 0.3s ease-in-out',
						opacity: '0.85',
						border: '1px solid #e4e4e7'
					}
				}
			},
			{
				light: {
					primary: '#009999',
					'primary-focus': '#b48ead',
					'primary-content': '#000000',
					secondary: '#5E81AC',
					'secondary-focus': '#5e81ac',
					'secondary-content': '#000000',
					accent: '#88c0d0',
					'accent-focus': '#88c0d0',
					'accent-content': '#000000',
					neutral: '#f7faff',
					'neutral-focus': '#f7faff',
					'neutral-content': '#2e3440',
					success: '#a5e844',
					warning: '#ff7c03',
					error: '#f66566',
					'base-100': '#d4d7db',
					'base-200': '#e0e3e8',
					'base-300': '#eceff4',
					'base-content': '#00020a',
					'--custom-bg1': '236, 239, 244',
					'--custom-bg2': '229, 233, 240',
					'--custom-bg3': '136, 195, 195',
					'--custom-text-hover': '#17cfcf',
					'--input-active-border': '#b3ecff',
					'--input-active-bg': '#d7e5fa',
					'--input-border': '#b3ecff',
					'--input-bg': '#e6e6e6',
					'--table-bg': '#0c0a29',
					'--header-text-color': '#faf9f6',
					'--table-bg': '#f0fcfc',
					'.skelteton': {
						'background-color': '#cbd5e1'
					},
					'.btn': {
						'border-radius': '6px',
						'font-weight': '400'
					},
					'.btn-xs': {
						height: '1.25rem',
						'min-height': '1.25rem'
					},
					'.btn-sm': {
						height: '1.75rem',
						'min-height': '1.75rem'
					},
					'.btn-md': {
						height: '2.25rem',
						'min-height': '2.25rem',
						'min-width': '10rem'
					},
					'.btn-lg': {
						height: '3rem',
						'min-height': '3rem',
						'min-width': '15rem'
					},
					'.btn:hover': {
						'box-shadow': '0.5px 0.5px 2px #e4e4e7, 0 0 10px #002c39 0 0 5px #002c39',
						transition: 'background 0.3s ease-in-out',
						opacity: '0.85',
						border: '1px solid #e4e4e7'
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
				'table-bg': 'var(--table-bg)',
				'header-text-color': 'var(--header-text-color)',
				'custom-text-hover': 'var(--custom-text-hover)',
				'input-active-border': 'var(--input-active-border)',
				'input-active-bg': 'var(--input-active-bg)',
				'input-border': 'var(--input-border)',
				'input-bg': 'var(--input-bg)'
			},
			gridTemplateColumns: {
				'tab-content': '1fr 0fr 1fr',
				'model-definition': '1fr 2fr'
			},
			boxShadow: {
				progress: '3px 3px 7px inset rgba(0, 0, 0, 0.4)'
			}
		}
	}
};
