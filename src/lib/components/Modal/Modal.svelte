
<script lang="ts">
  export let modalTitle = '';
  export let open = false;
  export let id = 'my-modal'; //this should come from component

  const handleClose = () => {
    let dialog = document.getElementById(id) as HTMLDialogElement;
    dialog.close();
  }
</script>

<dialog {id} class="modal" {open} data-test={id}>
  <div class="modal-box border-2 border-secondary">
    <p class="text-lg font-bold text-center">{modalTitle}</p>
   <div class="modal-action flex flex-col items-center w-full">
       <div class="flex flex-col items-center">
           <slot/>
           <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" type="reset" on:click={handleClose}>X</button>
       </div>
   </div>
  </div>
</dialog>