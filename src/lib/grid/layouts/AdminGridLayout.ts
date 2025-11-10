import type { GridConfig } from './GridConfigType';
import CompOne from '$lib/components/SampleDashCompOne/CompOne.svelte';
import CompTwo from '$lib/components/SampleDashCompTwo/CompTwo.svelte';
import CompOneData from '$lib/grid/data/CompOneData.json';

export const AdminGridConfig: GridConfig = [
	{
		x: 0,
		y: 0,
		w: 2,
		h: 4,
		min: { w: 2, h: 4 },
		title: 'CompOne',
		component: CompOne,
		props: { CompOneData }
	},
	{
		x: 2,
		y: 0,
		w: 2.5,
		h: 4,
		min: { w: 2, h: 4 },
		title: 'CompTwo',
		component: CompTwo,
		props: {}
	}
];

//NOTE - we need to carefully calculate x, y positions here
//we can pass any data for component inside props or it can be any other extra things for that specific component
