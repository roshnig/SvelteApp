<script lang="ts">
	import '../../app.css';
	import { page } from '$app/stores';

	 import SiteTitle from '$lib/components/site-title/SiteTitle.svelte';

	 const appTitle = 'MyApp';  //will display in browser tab
</script>


<svelte:head>
    <title>{appTitle}</title>
</svelte:head>

<header class="bg-base-300 m-0 p-0">my menu component</header>

<slot />

<footer>
	<div class="flow-root fixed bottom-0 align-middle inset-x-0 bg-base-300 h-[5%]">
		authenticated page footer
	</div>
</footer>
