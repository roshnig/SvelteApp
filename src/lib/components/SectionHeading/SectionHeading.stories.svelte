<script lang="ts" context="module">
	import { Template, Story } from '@storybook/addon-svelte-csf';
	import SectionHeading from '$lib/components/SectionHeading/SectionHeading.svelte';
	import { ComponentSize } from '$lib/enums/ComponentSize.enum';

	export const meta = {
		title: 'components/SectionHeading',
		component: SectionHeading,
		argtypes: {
			heading: { control: 'text' },
			variant: { option: ['header', 'boxheader', 'formsetHeading'], control: { type: 'select' } }
		}
	};
</script>

<Template let:args>
	<SectionHeading {...args}/>
</Template>

<Story
	name="Header variant"
	args={{ heading: 'test heading', variant: 'header' }}
/>

<Story
	name="Box Header variant"
	args={{ heading: 'test box heading', variant: 'boxheader' }}
/>

<Story
	name="Formset Header variant"
	args={{ heading: 'test formset heading', variant: 'formsetHeading' }}
/>