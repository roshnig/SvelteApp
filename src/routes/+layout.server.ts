import type { LayoutServerLoad } from './$types';

//make locals available to server side pages

export const load: LayoutServerLoad = async ({ locals }) => {
	return {
		user: locals.userId,
		roles: locals.roles
	};
};
