<script lang="ts" context="module">
    import { Template, Story } from '@storybook/addon-svelte-csf';
	import Button from '$lib/components/Button/Button.svelte';
	import { ComponentSize } from '$lib/enums/ComponentSize.enum';
    import FetchIcon from 'svelte-material-icons/TrayArrowDown.svelte';
    import uploadIcon from 'svelte-material-icons/TrayArrowUp.svelte';

	export const meta = {
		title: 'components/Button',
		component: Button,
		argtypes: {
			placeholder: { control: 'text' },
			ariaLabel: { control: 'text' },
			variant: { option: ['primary', 'secondary'], control: { type: 'select' } },
			size: {
				options: ComponentSize,
				control: { type: 'select' }
			},
            loading: {control: 'boolean'}
		}
	};
</script>

<Template let:args>
    {#if !args.icon}
        <Button {...args}>BUTTON</Button>
    {:else}
    <Button {...args}>
        BUTTON
        <svelte:component this={args.icon} slot="icon" />
    </Button>
    {/if}	
</Template>

<Story name="Primary small size" args={{ variant: 'primary', size: ComponentSize.Small }}/>
<Story name="Primary medium size" args={{ variant: 'primary' }}/>

<Story name="Secondary small size" args={{ variant: 'secondary', size: ComponentSize.Small }}/>

<Story name="loading small size" args={{ loading: true, size: ComponentSize.Small }}/>
<Story name="loading Medium size" args={{ loading: true, size: ComponentSize.Medium }}/>


<Story name="Disabled small size" args={{ disabled: true, size: ComponentSize.Small }}/>

<Story name="Success" args={{success: true }}/>
<Story name="Error" args={{error: true }}/>
<Story name="Warning" args={{warning: true }}/>

<Story name="Button with fetch icon" args={{icon: FetchIcon }}/>
<Story name="Button with upload icon" args={{icon: uploadIcon }}/>