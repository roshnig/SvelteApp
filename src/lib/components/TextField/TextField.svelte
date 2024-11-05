<script lang="ts">
	import { ComponentSize } from '$lib/enums/ComponentSize.enum';
    import type{HTMLInputAttributes} from 'svelte/elements';

	export let id: string;
	export let label: string;
	export let name: string;
	export let required = false;
	export let placeholder = label ? label.toLowerCase() : id ? id : '';
	export let ariaLabel = label ? label : id ? id : '';
	export let type: HTMLInputAttributes['type'] = 'text';
	export let value = '';
	//export let size: ComponentSize = ComponentSize.Small;
</script>

<div class="form-control w-full max-w-xs">
	<label class="label" for={id}>{label}</label>
	<input
		class="input input-bordered w-full"
		{id}
		{required}
		{placeholder}
		aria-label={ariaLabel}
		{type}
		{value}
		{name}
	/>
</div>
