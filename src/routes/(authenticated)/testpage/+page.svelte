<script lang="ts">
    import SectionHeading from "$lib/components/SectionHeading/SectionHeading.svelte";
     import {page} from "$app/stores";
	import ClientsTable from "$lib/components/clients-table/ClientsTable.svelte";

    export const data = $page.data.userData;
    console.log(data); // getting data here
</script>

<main class='mt-[5.4rem] p-0 w-full h-full'>
    <SectionHeading heading='My Clients'/>
    <section class="w-full h-2/5 mb-2 mt-1">
        <ClientsTable/>
    </section>
    <div class="flex items-center w-full h-3/5">
        <div class="flex flex-col gap-2 h-full w-full pl-2">
           <SectionHeading heading='My Tabs box' variant='boxheader'/>
           <div>component</div>
        </div>
    </div>
</main>