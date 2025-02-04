import { redirect } from '@sveltejs/kit';
import { message, superValidate } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { AuthRequestSchema } from '$lib/schemas/UserManagementSchema';
import { storeJWT } from '$lib/backend/authUtils';
import { MasterError, masterFetch } from '$lib/backend/api';
import type { AuthResponseJson } from '$lib/models/auth/AuthModel';
import { json } from '@sveltejs/kit';

export const load = async () => {
	const loginForm = await superValidate(zod(AuthRequestSchema));
	return { loginForm };
};

/* IMP - If will add common server.ts file for this route, these actions won't work. But above load function will work.
         for now I am adding server.ts file in this unauthenticated folder. which ideally should be inside
		 authenticated route just in that route, we will need to pass token but here we don't need token.
	so if you want these action to work, remove server.ts file from this folder
 */
export const actions = {
	default: async ({ request, cookies }) => {
		const loginForm = await superValidate(request, zod(AuthRequestSchema));

		if (!loginForm.valid) return message(loginForm, 'Invalid Credentials');

		let responseData: AuthResponseJson;

		try {
			responseData = await masterFetch({
				endpoint: 'users/auth',
				method: 'POST',
				body: JSON.stringify(loginForm.data),
				timeoutMs: 5000
			});

			//console.log(responseData);
			//getting response back but jwt is not correct, so not able to use it.
			//redirect(303, '/testpage');
		} catch (error) {
			// if (error instanceof MasterError) {
			// 	if (!error.message) {
			// 		error.message =
			// 			'unexpected server error. Pls try again shortly or contact your administrator.';
			// 	}
			// 	return message(loginForm, error.message);
			// }
			// return message(loginForm, 'Unexpeced server error pls contact ur administrator');
			console.error(error);
			//redirect(303, '/testpage'); // remove this later and uncomment above and below lines
		}

		storeJWT(cookies, responseData.jwttoken);
		redirect(303, '/');
	}

	// default: async ({ request, cookies }) => {
	// 	const loginForm = await superValidate(request, zod(AuthRequestSchema));

	// 	if (!loginForm.valid) return message(loginForm, 'Invalid Credentials');

	// 	let responseData: AuthResponseJson;

	// 	try {
	// 		responseData = await masterFetch({
	// 			endpoint: 'users/',
	// 			method: 'GET'
	// 		});

	// 		//console.log(json(responseData));
	// 		console.log(responseData);
	// 		redirect(303, '/');
	// 	} catch (error) {
	// 		if (error instanceof MasterError) {
	// 			if (!error.message) {
	// 				error.message =
	// 					'unexpected server error. Pls try again shortly or contact your administrator.';
	// 			}
	// 			return message(loginForm, error.message);
	// 		}
	// 		return message(loginForm, 'Unexpeced server error pls contact ur administrator');

	// 		//redirect(303, '/testpage'); // remove this later and uncomment below lines
	// 	}

	// 	// storeJWT(cookies, responseData.jwttoken);
	// 	// redirect(303, '/');
	// }
};
