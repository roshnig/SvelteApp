<script lang="ts">
	import Button from '../Button/Button.svelte';
	import { ComponentSize } from '$lib/enums/ComponentSize.enum';
	import Modal from '../Modal/Modal.svelte';
	import UploadForm from '../UploadForm/UploadForm.svelte';
	import domtoimage from 'dom-to-image';
	import {jsPDF} from 'jspdf';


	const handleOnClick = () => {
		let uploadModal = document.getElementById('uploadModal') as HTMLDialogElement;
		uploadModal.showModal();
	};

	const handleExportPDF = () => {
		//we will need id of section which we want to print - i am passing clients table id here
        let clientTableDiv = document.getElementById('clienttable');

		//if you want to hide some items in pdf, then set display none
		// const myBtn = document.querySelector('.my-btn');
		// myBtn.style.display = 'none';

		domtoimage
		   .toPng(clientTableDiv)
		   .then((dataurl) => {
			   const pdf = new jsPDF('landscape', 'mm', 'a4');
			   const pdfWidth = pdf.internal.pageSize.getWidth() - 8;
			   const pdfHeight = pdf.internal.pageSize.getHeight() - 90;
			   //pdf.setFontSize(12);
			   pdf.text('My PDF for Clients table', 4, 15);
			   pdf.addImage(dataurl, 'PNG', 4, 20, pdfWidth, pdfHeight);
			   pdf.save('clients.pdf');

			  // myBtn.style.display = 'block';  //after pdf save, display btn again
		   })
		   .catch((error) => {
			console.error('Error in capturing image pdf: ', error);
			// myBtn.style.display = 'block';  //display btn again
		   })

	}
</script>

<div class="flex justify-between fixed bottom-0 align-middle inset-x-0 bg-base-300 h-[5%] p-2">
	<div>My Logo</div>
	<div>my banner</div>
	<div class='flex justify-end mb-1'>
	   <div>
		<Button name="upload" size={ComponentSize.Small} type="button" on:click={handleOnClick}
			>Upload</Button
		>
		</div>
		<div class='ml-2'>
		   <Button name="export" size={ComponentSize.Small} type="button" on:click={handleExportPDF}
			>Export</Button
		>
		</div>
	</div>
</div>

<Modal modalTitle="Upload Data" id="uploadModal">
	<UploadForm></UploadForm>
</Modal>
