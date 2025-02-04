<script lang="ts">
    export let variant: 'header' | 'boxheader' | 'formsetHeading' = 'header';
    export let heading = '';

    const baseClasses = 'w-full flex items-center rounded-none';
    const variantClasses = {
        header: `${baseClasses} h-10 bg-secondary text-lg uppercase justify-center text-white fixed top-[3rem] z-[1500]`,
        boxheader: `${baseClasses} h-6 bg-primary text-xs justify-center text-white`,
        formsetHeading: `${baseClasses} h-6 uppercase text-sm justify-start`
    }

    $: classes = variantClasses[variant];
    $: ariaLevel = variant === 'header' ? 1 : 2;
</script>

<div data-test={variant} role='heading' class={classes} aria-level={ariaLevel}>
    {heading}
</div>