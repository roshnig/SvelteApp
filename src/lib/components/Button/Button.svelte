<script lang="ts">
	
   import type{HTMLButtonAttributes} from 'svelte/elements';
   import {twMerge} from 'tailwind-merge';
   import {ComponentSize} from '$lib/enums/ComponentSize.enum'

   export let ariaLabel: string = '';
   export let disabled = false;
   export let error = false;
   export let loading = false;
   export let success = false;
   export let size:ComponentSize = ComponentSize.Medium;
   export let type:HTMLButtonAttributes['type'] = 'button'; //note - by default button type is always submit
   export let warning = false;

   const sizeClasses = {
    [ComponentSize.XSmall]: 'btn-xs text-xs',
    [ComponentSize.Small]: 'btn-sm text-sm',
    [ComponentSize.Medium]: 'btn-md text-base',
    [ComponentSize.Large]: 'btn-lg text-lg'
   }

    const loadingSpinnerSizeClasses = {
    [ComponentSize.XSmall]: 'loading-xs',
    [ComponentSize.Small]: 'loading-sm',
    [ComponentSize.Medium]: 'loading-md',
    [ComponentSize.Large]: 'loading-lg'
   }

   const statusClasses = {
    default: 'btn-primary',
    disabled: 'btn-disabled cursor-not-allowed pointer-events-none from-grey-300 from-30% to-grey-600 to-75%',
    error: 'btn-error from-rose-300 from-5% to-red-600 to-85%',
    success: 'btn-success from-lime-100 from-5% to-success to-85%',
    warning: 'btn-warning from-amber-100 from-5% to-warning to-85%'
   }

   const variantClasses = {
    primary: 'from-accent from-5% to-primary to-85%',
    secondary: 'from-cyan-50 from-5% to-teal-900 to-85% text-[#022D42]'
   };

   const hasIcon = $$slots.icon != undefined;
   const alignLeftClass = hasIcon? 'text-left': 'text-center';
   const hiddenClass = hasIcon? '': 'hidden';

   $: loadingSpinnerClasses = `loading loading-spinner ${loadingSpinnerSizeClasses[size]}`;

   $: stylingClass = disabled ? statusClasses.disabled : error ? statusClasses.error: warning? statusClasses.warning : success? statusClasses.success : statusClasses.default;

   $: variantClass = $$props.variant === 'secondary'? variantClasses.secondary: variantClasses.primary;

   $: buttonClass = twMerge(
    'btn bg-gradient-to-b flex justify-evenly w-full',  //later added w-full
    variantClass,
    stylingClass,
    sizeClasses[size],
    $$props.class   // this will enable to pass extra classes inside component itself
   )

   $: textClass = twMerge('flex-1 overflow-hidden text-ellipsis whitespace-nowrap', alignLeftClass); //added later overflow-hidden text-ellipsis whitespace-nowrap
   $: svgClass = twMerge(`w-6 h-6 [&>svg]:w-full [&>svg]:h-full`, hiddenClass)
   
</script>

<div>
   <button
    {...$$restProps}
    class={buttonClass}
    type={type}
    aria-label={ariaLabel}
    on:click
    on:change
    on:keydown
    on:keyup
    on:touchstart|passive
    on:touchend
    on:touchcancel
    on:mouseenter
    on:mouseleave
    {disabled}
>
  {#if loading}
  <div data-test='loading-spinner' class={loadingSpinnerClasses}></div>
  {:else}
    <span class={textClass}>
        <slot/>
    </span>
    <div class={svgClass} data-test='icon'>
        <slot name='icon'></slot>
    </div>
  {/if}
</button> 
</div>

