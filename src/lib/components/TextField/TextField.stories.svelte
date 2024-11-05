<script lang="ts" context="module">
	import { Template, Story } from '@storybook/addon-svelte-csf';
	import TextField from './TextField.svelte';
	import { ComponentSize } from '$lib/enums/ComponentSize.enum';

	export const meta = {
		title: 'components/TextField',
		component: TextField,
		argtypes: {
			placeholder: { control: 'text' },
			ariaLabel: { control: 'text' },
			variant: { option: ['login', 'standard'], control: { type: 'select' } },
			size: {
				options: ComponentSize,
				control: { type: 'select' }
			}
		}
	};

	const formatter = (value: string) => value.toUpperCase();
</script>

<Template let:args>
	<TextField {...args}></TextField>
</Template>

<Story
	name="standard text field -xs"
	args={{ id: 'test', label: 'Name', name: 'name',  size: ComponentSize.XSmall }}
/>
<Story
	name="standard text field with placeholder"
	args={{ id: 'test', name='password', label: 'Name', size: ComponentSize.XSmall, placeholder: 'i am custom ph..' }}
/>
