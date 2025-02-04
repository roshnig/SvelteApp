import { writable } from 'svelte/store';

interface TestObject {
	name: string;
	email: string;
}
type TestDTO = TestObject[];

export const testStore = writable<TestDTO>([]);
