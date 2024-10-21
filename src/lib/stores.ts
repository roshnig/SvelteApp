import { persisted } from 'svelte-persisted-store';
//import {Role}

const colorScheme = persisted('colorScheme', 'dark');

export { colorScheme };
