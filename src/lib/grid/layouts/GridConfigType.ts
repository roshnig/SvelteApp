import type { ComponentType } from 'svelte';

export interface GridItem {
	x: number;
	y: number;
	w: number;
	h: number;
	min?: { w: number; h: number };
	max?: { w: number; h: number };
	title: string;
	component: ComponentType;
	props: object;
}

export type GridConfig = GridItem[];
