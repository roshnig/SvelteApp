import { redirect } from '@sveltejs/kit';
import { message, superValidate } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { AuthRequestSchema } from '$lib/schemas/UserManagementSchema';
import { storeJWT } from '$lib/backend/authUtils';
import { MasterError, masterFetch } from '$lib/backend/api';
import type { AuthResponseJson } from '$lib/models/auth/AuthModel';

export const load = async () => {
	const loginForm = await superValidate(zod(AuthRequestSchema));
	return { loginForm };
};

export const actions = {
	default: async ({ request, cookies }) => {
		const loginForm = await superValidate(request, zod(AuthRequestSchema));

		if (!loginForm.valid) return message(loginForm, 'Invalid Credentials');

		let responseData: AuthResponseJson;

		// try {
		// 	responseData = await masterFetch({
		// 		endpoint: '/users/auth',
		// 		method: 'POST',
		// 		body: JSON.stringify(loginForm.data),
		// 		timeoutMs: 5000
		// 	});
		// } catch (error) {
		// 	if (error instanceof MasterError) {
		// 		if (!error.message) {
		// 			error.message =
		// 				'unexpected server error. Pls try again shortly or contact your administrator.';
		// 		}
		// 		return message(loginForm, error.message);
		// 	}
		// 	return message(loginForm, 'Unexpeced server error pls contact ur administrator');
		// }

		// storeJWT(cookies, responseData.jwttoken);

		// redirect(303, '/');

		redirect(303, '/testpage'); //uncomment above and remove this later
	}
};
