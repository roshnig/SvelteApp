<script lang="ts">
	import { ComponentSize } from '$lib/enums/ComponentSize.enum';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import EyeIcon from 'svelte-material-icons/EyeOutline.svelte';
	import EyeOffIcon from 'svelte-material-icons/EyeOffOutline.svelte';

	export let id: string;
	export let label: string;
	export let name: string;
	export let required = false;
	export let placeholder: string = label ? label.toLowerCase() : id ? id : '';
	export let ariaLabel: string = label ? label : id ? id : '';
	export let helperText: string = '';
	export let type: HTMLInputAttributes['type'] = 'text';
	export let value = '';
	export let errorMessage: string | string[] = '';
	export let variant: 'login' | 'standard' = 'standard';
	export let size: ComponentSize = ComponentSize.Small;
	export let labelOnRight: boolean = false;
	export let format: ((value: string) => string | number) | null = null;

	let isPasswordTextVisible = false;
	const formatValue = () => (value = format?.(value).toString() ?? value);

	let inputType: HTMLInputAttributes['type'] = type;
	$: {
		if (type === 'password') {
			inputType = isPasswordTextVisible ? 'text' : 'password';
		} else {
			inputType = type;
		}
	}

	let inputStyle = 'input input-bordered w-full max-w-xs focus:outline-none focus:ring-1';

	const variantClasses = {
		login: `${inputStyle} bg-input-bg focus:bg-input-active-bg focus:border-input-active-border focus:ring-input-active-border`,
		standard: `${inputStyle} bg-white rounded border-input-border focus:bg-white text-slate-900 focus:border-slate-200 focus:ring-slate-300`
	};

	const sizeClasses = {
		[ComponentSize.XSmall]: 'h-5',
		[ComponentSize.Small]: 'h-6',
		[ComponentSize.Medium]: 'h-10',
		[ComponentSize.Large]: 'h-14'
	};

	const textClasses = {
		[ComponentSize.XSmall]: 'text-xs',
		[ComponentSize.Small]: 'text-sm',
		[ComponentSize.Medium]: 'text-base',
		[ComponentSize.Large]: 'text-lg'
	};

	$: variantClass = $$props.variant === 'login' ? variantClasses.login : variantClasses.standard;

	$: inputStyle =
		$$props.variant === 'login'
			? variantClass
			: `${variantClass} ${sizeClasses[size]} ${textClasses[size]}`;

	$: classes = errorMessage ? `${inputStyle} border-red-400` : inputStyle;

	$: labelOnLeft = $$props.variant === 'login' && label ? false : true;

	let labelClasses = `label-text ${textClasses[size]} ${required ? 'required' : null}`;
	$: labelClasses = labelOnLeft ? `${labelClasses} mr-6 text-nowrap` : `${labelClasses}`;

	function togglePasswordVisibility() {
		isPasswordTextVisible = !isPasswordTextVisible;
	}

	function handleInput(event: Event) {
		value = (event.target as HTMLInputElement).value;
		const inputEvent = new CustomEvent('input', { detail: value });
		dispatchEvent(inputEvent);
	}

	formatValue();
</script>

<div class="form-control w-full max-w-xs">
	<div class={labelOnLeft && label ? `flex items-baseline justify-between` : 'm-0'}>
		<div class={labelOnLeft && label ? `block pt-0 pb-0 w-2/5` : 'm-0'}>
			{#if label}
				<label
					class={helperText && labelOnLeft
						? 'label py-0'
						: labelOnRight
							? 'label justify-end'
							: 'label'}
					for={id}
				>
					<p class={labelClasses} data-test={`${id}-label`}>{label}</p>
				</label>
			{/if}

			{#if helperText}
				<p class="text-xs mb-1 pl-1 opacity-50" data-test={`${id}-helpTxt`}>{helperText}</p>
			{/if}
		</div>
		<div class={labelOnLeft ? `block pt-0 pb-0 m-0` : 'm-0'}>
			<div class="relative w-full">
				{#if type === 'password'}
					<button
						class="absolute inset-y-0 right-0 flex items-center px-2"
						on:click={togglePasswordVisibility}
						id={`${id}-password-visibility-toggle`}
						data-test={`${id}-password-visibility-toggle`}
						aria-label="Password visibility toggle button"
						type="button"
					>
						{#if isPasswordTextVisible}
							<EyeIcon viewBox="0 0 24 24" height="20" width="20" />
						{:else}
							<EyeOffIcon viewBox="0 0 24 24" height="20" width="20" />
						{/if}
					</button>
				{/if}
				<input
					{...$$restProps}
					{id}
					name={id}
					class={classes}
					type={inputType}
					{placeholder}
					aria-label={ariaLabel}
					data-test={id}
					required
					{value}
					on:input={handleInput}
					on:focusout
					on:keydown
					on:keyup
					on:touchstart|passive
					on:touchend
					on:touchcancel
					on:mouseenter
					on:mouseleave
					on:change={formatValue}
				/>
			</div>

			{#if errorMessage}
				<p class="mt-1 text-sm text-error" id={`${id}-errMsg`}>{errorMessage}</p>
			{/if}
		</div>
	</div>
</div>

<style>
	input[type='password']::-ms-reveal,
	input[type='password']::-ms-clear {
		diaplay: none;
	}

	.required:after {
		content: '*';
	}

	/* input::-webkit-outer-spin-button
	input::-webkit-inner-spin-button{
        -webkit-appearance: none;
		margin:0;
	} */

	input[type='number'] {
		-moz-appearance: textfield;
	}
</style>
