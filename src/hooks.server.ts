import { type Cookies, type Handle } from '@sveltejs/kit';
import jwt, { type JwtPayload } from 'jsonwebtoken'; //correct one
//import type { JwtPayload } from '$lib/models/auth/AuthModel';
import { redirect } from '@sveltejs/kit';
import { masterFetch } from '$lib/backend/api';
import { clearToken, storeJWT } from '$lib/backend/authUtils';
import type { UserInfoModel } from '$lib/models/auth/UserInfoModel';

const unprotectedRoutes: string[] = ['/login', '/logout', '/reset-password', '/signup']; //'/testpage'

export const handle: Handle = async ({ event, resolve }) => {
	const accessToken: string | null = event.cookies.get('accessToken');

	//user is not logged in, route to login page
	if (!accessToken && !unprotectedRoutes.includes(event.url.pathname)) {
		return redirect(303, '/login');
	}

	// user is logged in   - //uncomment this in real scenario
	// if (accessToken) {
	// 	//await refreshOrClearToken(event.cookies, event.locals, accessToken); ////uncomment this in real scenario

	// 	//Token has expired and user is not on an unprotected route
	// 	if (!event.locals.userId && !unprotectedRoutes.includes(event.url.pathname)) {
	// 		return redirect(303, '/login');
	// 	}
	// }
	return resolve(event);
};

async function refreshOrClearToken(cookies: Cookies, locals: App.Locals, token: string) {
	try {
		const userDetails = await masterFetch<UserInfoModel>({
			endpoint: 'users/me',
			method: 'GET',
			jwt: token,
			timeoutMs: 5000
		});

		//Token has been refreshed so store it and update locals
		storeJWT(cookies, userDetails.refreshToken);
		const { user_id, roles } = jwt.decode(userDetails.refreshToken) as JwtPayload;
		locals.userId = user_id;
		locals.roles = roles;
	} catch (err) {
		//Token could not be refreshed (likely expired), clear it.
		console.log('********** here **************');
		console.error(err);
		clearToken(cookies, locals);
	}
}
