import { clearToken } from '$lib/backend/authUtils';
import { redirect } from '@sveltejs/kit';

export const load = async ({ cookies, locals }) => {
	clearToken(cookies, locals);
	redirect(303, '/login');
};
