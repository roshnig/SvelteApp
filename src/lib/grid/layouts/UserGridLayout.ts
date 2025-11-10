import type { GridConfig } from './GridConfigType';
import CompTwo from '$lib/components/SampleDashCompTwo/CompTwo.svelte';

export const UserGridConfig: GridConfig = [
	{
		x: 0,
		y: 0,
		w: 4.5,
		h: 8,
		min: { w: 2, h: 4 },
		title: 'CompTwo',
		component: CompTwo,
		props: {}
	}
];

//NOTE - we need to carefully calculate x, y positions here
//we can pass any data for component inside props or it can be any other extra things for that specific component
