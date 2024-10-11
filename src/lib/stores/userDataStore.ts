import type { UserDataType } from '$lib/interfaces/userData.interface';
import { writable } from 'svelte/store';

const defaults = {
	name: '',
	surname: '',
	class: '',
	age: 10
};

export const userDataStore = writable<UserDataType>({ ...defaults });

// call this function inside your component to reset data to default values - resetUserDataStore()
export const resetUserDataStore = () => {
	userDataStore.set(JSON.parse(JSON.stringify(defaults)));
};
