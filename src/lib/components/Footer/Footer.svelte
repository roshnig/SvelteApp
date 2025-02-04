<script lang="ts">
	import Button from "../Button/Button.svelte";
   import { ComponentSize } from '$lib/enums/ComponentSize.enum';
	import Modal from "../Modal/Modal.svelte";
	import UploadForm from "../UploadForm/UploadForm.svelte";

    const handleOnClick = () => {
        let uploadModal = document.getElementById('uploadModal') as HTMLDialogElement;
        uploadModal.showModal()
    }

</script>

<div class="flex justify-between fixed bottom-0 align-middle inset-x-0 bg-base-300 h-[5%] p-2">
    <div>My Logo</div>
    <div>my banner</div>
    <div>
       <Button name='upload' size={ComponentSize.Small} type='button' on:click={handleOnClick}>Upload</Button>
    </div>
</div>

<Modal modalTitle="Upload Data" id="uploadModal">
   <UploadForm></UploadForm>
</Modal>