<script>
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	//import Button from "$lib/components/Button/Button.svelte";
</script>

<div>
	This is my error page : {$page.status} : {$page.error?.message}
</div>
