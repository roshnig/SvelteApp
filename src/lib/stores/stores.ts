// This store will persist data in memory as this is external package store

import { persisted } from 'svelte-persisted-store';
import { Role } from '../enums/Role.enum';

const colorScheme = persisted('colorScheme', 'dark'); // default scheme will be dark
const selectedRole = persisted('selectedRole', Role.User);

export { colorScheme, selectedRole };
