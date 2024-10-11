<script lang="ts" context='module'>
    import { Template, Story } from '@storybook/addon-svelte-csf';
  import TextField from './TextField.svelte';

  export const meta = {
    title: 'components/TextField',
    component: TextField,
    argtypes: {
        placeholder: {control:'text'},
        ariaLabel:{control:'text'},
        variant: {option: ['login', 'standard'], control: {type: 'select'}},
        // size: {
        //     options: ComponentSize,
        //     control: {type:'select'}
        // }
    }
  }

</script>