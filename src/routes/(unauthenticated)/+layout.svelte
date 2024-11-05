<script lang="ts">
	import '../../app.css';
	import { page } from '$app/stores';
  import SiteTitle from '$lib/components/site-title/SiteTitle.svelte';

	 const appTitle = 'MyApp';  //will display in browser tab
</script>

<svelte:head>
    <title>{appTitle}</title>
</svelte:head>

<nav class="flex justify-between">
  <SiteTitle/>
</nav>

<slot />

<footer>
    <div class="flow-root fixed bottom-0 align-middle inset-x-0 bg-base-300 h-[5%] p-1">
        My footer logo
    </div>
</footer>
