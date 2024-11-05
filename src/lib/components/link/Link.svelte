<!-- svelte-ignore a11y-missing-attribute -->
<!-- disabled warning as href is forwarded via restprops here in a tag -->
<a {...$$restProps} class='text-sm hover:underline'>
    <slot/>
</a>