<script lang="ts">
	import { AlertStatus } from "$lib/enums/AlertStatus.enum";
	import { ComponentSize } from "$lib/enums/ComponentSize.enum";
	import { createEventDispatcher } from "svelte";
	import Alert from "../Alert/Alert.svelte";
	import Button from "../Button/Button.svelte";
	import { deserialize } from "$app/forms";

let files: FileList | null;
let errMessage = '';
let message = '';
let successMessage  = '';
let data: any[];
let loading = false;
let disabled = false;

const invalidFileErrorMsg = 'only .txt or .xml files are allowed to upload';
const allowedTypes = ['.txt', '.xml'];

const handleFormReset = () => {
    files = null;
    errMessage = '';
    message = '';
    successMessage = '';
    loading = false;
    disabled = false;
    (document.getElementById('file') as HTMLInputElement).value = '';
}

const isFileValid = (fileName: string, allowedTypes: string[]) => {
    const dotIndex = fileName.lastIndexOf('.');
    const ext = fileName.substring(dotIndex);
    if(!allowedTypes.includes(ext)) return false;
    else return true;
}

const handleFileChange = (event: Event) => {
   let fileName = (event.target as HTMLInputElement).files[0].name;
   if(!isFileValid(fileName, allowedTypes)){
    disabled = true;
    errMessage = invalidFileErrorMsg;
   }
}

const dispatch = createEventDispatcher();  //If need to dispatch some data to parent component
const handleUpload = async (event: SubmitEvent) => {
   event.preventDefault();
   data = [];

   const formData = new FormData(event.target as HTMLFormElement);

   if(files.length){
    loading = true;
    let endpoint = 'clients/uploadfile';    //'/custom/fileupload'
    const response = await fetch (`/?${endpoint}`, {
        method: 'POST',
        body: formData
    })
    if(response.ok){
        //const json = deserialize(await response.text()); //as myDTO[] | myResponseData
       const json =  await response.text();
       console.log('uploaded data - ', json)
       loading = false;
       message = '';

       dispatch('upload', {uploadedData : data});  //send this data to parent inside upload event **** read this on footer pending

       successMessage = 'data uploaded!'

       //close modal after sometime
       setTimeout(() => {
        (document.getElementById('uploadModal') as HTMLDialogElement).close();
        handleFormReset()
       }, 2500);
    }else{
        console.error('response not ok');
        loading = false;
        message = 'Error from api'
    }
   }
}

</script>

<!-- In case of upload form enctype="multipart/form-data and in api body, we need to send formData not json object"
      also check server.ts post method where we have special body type for this upload endpoint line 39.
      in backend , i am not reading this file, jst returning fake data
-->
<form
    enctype="multipart/form-data"
    on:submit={handleUpload}
    method="POST"
    id="upload_form"
> 
   <input
      type='file'
      class="file-input file-input-bordered w-full mb-1"
      name='file'
      id='file'
      accept=".txt, .xml"
      bind:files
      on:click={handleFormReset}
      on:change={handleFileChange}
   />
   <p class="text-red-600 text-justify" data-test='err'>{errMessage}</p>
   <div class="flex justify-center mt-6">
      <Button size={ComponentSize.Small} type='submit' {loading} {disabled} ariaLabel='Upload Button'>UPLOAD</Button>
   </div>
   <div class="mt-5 w-full">
     {#if message}
        <Alert status={AlertStatus.Error} {message}/>
     {/if}
     {#if successMessage}
        <Alert status={AlertStatus.Success} message={successMessage}/>
     {/if}
   </div>
   
</form>