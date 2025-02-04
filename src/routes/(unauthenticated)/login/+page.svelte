<script lang="ts">
	import Alert from "$lib/components/Alert/Alert.svelte";
	import Button from "$lib/components/Button/Button.svelte";
	import Link from "$lib/components/link/Link.svelte";
	import TextField from "$lib/components/TextField/TextField.svelte";
	import { AlertStatus } from "$lib/enums/AlertStatus.enum.js";
	import { ComponentSize } from "$lib/enums/ComponentSize.enum";
	import {superForm} from 'sveltekit-superforms';

	export let data;
	const {form, message, delayed, enhance} = superForm(data.loginForm, {resetForm: false})

	//replace line 33 value with -  <!-- bind:value={$form.username}  -->
	//replace line 45 with bind:value={$form.password}

</script>

<main class="flex items-center justify-center max-h-screen" data-test='login-page'>
	<div class="flex flex-col items-center w-full pt-16" data-test='login-container'>
      <form 
	    method='post' 
		class="flex flex-col items-center bg-base-300 pt-8 pb-4 rounded-lg shadow-lg w-full max-w-md"
		data-test='login-form'
		use:enhance
		>
      <h1 class='text-3xl p-4'>LOGIN</h1>
	  <div class="pb-4 w-80">
         <TextField 
		      autocomplete='username'
		      id='username' 
			  label='Username' 
			  name='username' 
			  required
			  value='rg@gmail.com'			
			  variant='login'
			/>
	  </div>
	   <div class="pb-4 w-80">
          <TextField 
		      autocomplete='current-password'
		      id='password'
			  label='Password' 
			  name='password' 
			  type='password'
			  required
			  value="rytiiyi"
			  variant='login'
		   />
	  </div>

	  <div class="pb-4" data-test='login-form-submit'>
		<Button type='submit' variant='primary' size={ComponentSize.Large} loading={$delayed}>LOGIN</Button>
	  </div>

	  <div class="pb-2">
		<Link href='/signup'>Sign UP</Link>
	  </div>

	  <div class='pb-4 w-full'>
		{#if $message}
			<Alert status={AlertStatus.Error} message={$message}></Alert>
		{/if}
	  </div>
	  </form>
	</div>	
</main>
