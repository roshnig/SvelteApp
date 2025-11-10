<script>
    // @ts-nocheck - There is no interface for gridItem so ts check is disabled
   import {GridItem}  from 'svelte-grid-extended';
   import Dragger from 'svelte-material-icons/DragVariant.svelte';
   import Resizer from 'svelte-material-icons/ResizeBottomRight.svelte';

   export let title;
</script>

<GridItem  
   {...$$props}
    previewClass="bg-base-300 rounded"  
    class="flex flex-col rounded shadow drop-shadow-[0_0px_2px_rgb(158,202,237)]"
>
   <div slot="moveHandle" let:moveStart>
     <div class="flow-root bg-primary text-header-text-color text-center pr-1 pt-1 cursor-move rounded-t" on:pointerdown={moveStart}>
       <div class="float-right">
           <Dragger viewBox="0 0 24 24" height="16" width="16" size="0.5em"/>
       </div>
       <h2 class="pl-4 text-sm text-center">{title}</h2>
     </div>    
   </div>
    <slot />
     <div slot="resizeHandle" let:resizeStart>
        <div class="flow-root bg-base-300 text-center pr-1 rounded-b">
           <div class="float-right cursor-nwse-resize" on:pointerdown={resizeStart}>
            <Resizer viewBox="0 0 24 24" height="16" size="0.5em"/>
           </div>
        </div>
     </div>   
</GridItem>