<script lang="ts">
    import Grid from "svelte-grid-extended";
    import GridItem from "$lib/grid/GridItem.svelte";
    import {colorScheme} from '$lib/stores/themeStore'
    import {selectedRole} from '$lib/stores/themeStore'
    import {Role} from '$lib/enums/Role.enum';
    import type{GridConfig} from '$lib/grid/layouts/GridConfigType';
    import {AdminGridConfig} from '$lib/grid/layouts/AdminGridLayout';
    import {UserGridConfig} from '$lib/grid/layouts/UserGridLayout';

    let selectedGridConfig:GridConfig = AdminGridConfig;

    const itemSize = {height: 40};

    selectedRole.subscribe(() => {
        switch($selectedRole) {
            case Role.Admin:
                selectedGridConfig = AdminGridConfig;
                break;
            case Role.User:
                selectedGridConfig = UserGridConfig;
                break;
            default:
                break;
        }
    })
</script>

{#key selectedGridConfig || $colorScheme}
    <Grid {itemSize} cols={10} collision="compress" class="mt-14 mb-8">
        {#each selectedGridConfig as {x, y, w, h, min, max, title, component, props} }
            <GridItem {x} {y} {w} {h} {min} {max} {title}>
               <svelte:component this={component} {...props}/>
            </GridItem>
        {/each}

    </Grid>
{/key}