<script lang="ts">
    import SectionHeading from "$lib/components/SectionHeading/SectionHeading.svelte";
</script>

<main class='mt-14 p-0 w-full h-full'>
    <SectionHeading heading='My Testpage'/>
    <section class="w-full h-2/5 mb-2 mt-1">
        <div>my Users table here</div>
    </section>
    <div class="flex items-center w-full h-3/5">
        <div class="flex flex-wrap h-full w-1/3">table</div>
        <div class="flex flex-col gap-2 h-full w-2/3 pl-2">
           <SectionHeading heading='My Test box' variant='boxheader'/>
           <div>component</div>
        </div>
    </div>
</main>