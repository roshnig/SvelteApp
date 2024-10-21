<script lang="ts">
	import '../../app.css';
	import { page } from '$app/stores';

	const siteTitle = 'My Shopping List';
</script>

<svelte:head>
	<title>My title</title>
</svelte:head>

<!-- <nav class="flex justify-between">
  <h1 class="text-xl pl-4 pt-3 float-left" data-sveltekit-reload>
    <a href="/">MyShoppingCart</a>
  </h1>
</nav> -->

<header class="bg-base-300 m-0 p-0">my menu component</header>

<slot />

<footer>
	<div class="flow-root fixed bottom-0 align-middle inset-x-0 bg-base-300 h-[5%]"></div>
</footer>
