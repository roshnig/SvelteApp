<script lang="ts" context="module">
	import { Template, Story } from '@storybook/addon-svelte-csf';
	import TextField from '$lib/components/TextField/TextField.svelte';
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

<Story name="login variant" args={{ id: 'test', label: 'Name', variant: 'login' }} />
<Story
	name="login variant -required"
	args={{ id: 'test', label: 'Name', variant: 'login', required: true }}
/>
<Story
	name="login variant - helper text"
	args={{
		id: 'test',
		label: 'Name',
		variant: 'login',
		helperText: 'on click, input border and input field color will change'
	}}
/>
<Story
	name="login variant - error"
	args={{ id: 'test', label: 'Name', variant: 'login', errorMessage: 'err msg ...' }}
/>
<Story
	name="login variant - no label"
	args={{ id: 'test', placeholder: ' Enter your name', variant: 'login' }}
/>
<Story
	name="login variant - custom placeholder"
	args={{ id: 'test', label: 'Name', variant: 'login', placeholder: 'pls enter your name' }}
/>
<Story
	name="login variant -password type field"
	args={{ id: 'test', label: 'Password', type: 'password', variant: 'login' }}
/>
<Story name="standard text field" args={{ id: 'test', label: 'Name' }} />
<Story
	name="standard text field -xs"
	args={{ id: 'test', label: 'Name', size: ComponentSize.XSmall }}
/>
<Story
	name="standard text field -Large"
	args={{ id: 'test', label: 'Name', size: ComponentSize.Large }}
/>
<Story
	name="standard text field - with helper text"
	args={{ id: 'test', label: 'Unit', helperText: '(in cms)' }}
/>
<Story
	name="standard text field - with error"
	args={{ id: 'test', label: 'Name', errorMessage: 'error msg here ...' }}
/>
<Story name="standard text field - required" args={{ id: 'test', label: 'Name', required: true }} />
<Story name="standard text field - without label" args={{ id: 'test', required: true }} />
<Story
	name="standard text field - without label - err & helptext"
	args={{
		id: 'test',
		required: true,
		helperText: 'I am helper text',
		errorMessage: 'err msg ....'
	}}
/>
<Story
	name="standard text field - with formatter"
	args={{ id: 'test', label: 'Name', format: formatter }}
/>
<Story
	name="standard text field with placeholder"
	args={{ id: 'test', label: 'Name', size: ComponentSize.XSmall, placeholder: 'i am custom ph..' }}
/>
