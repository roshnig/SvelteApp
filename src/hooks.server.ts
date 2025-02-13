import { type Cookies, type Handle } from '@sveltejs/kit';
import jwt, { type JwtPayload } from 'jsonwebtoken'; //correct one
//import type { JwtPayload } from '$lib/models/auth/AuthModel';
import { redirect } from '@sveltejs/kit';
import { masterFetch } from '$lib/backend/api';
import { clearToken, storeJWT } from '$lib/backend/authUtils';
import type { UserInfoModel } from '$lib/models/auth/UserInfoModel';

//****  msw is for mocking api response in playwright tests. it can be used for vitest as well *****/
// import { mswServer } from './mocks/mswServer';
// import { MSW_ENABLED } from '$env/static/private';

// if (MSW_ENABLED === 'true') {
// 	mswServer.listen(); //insted of real api, this hook will listen mock api data and routes
// }

const unprotectedRoutes: string[] = ['/login', '/logout', '/reset-password', '/signup']; //'/testpage'

export const handle: Handle = async ({ event, resolve }) => {
	const accessToken: string | null = event.cookies.get('accessToken');

	//user is not logged in, route to login page
	if (!accessToken && !unprotectedRoutes.includes(event.url.pathname)) {
		return redirect(303, '/login');
	}

	// // user is logged in   - //uncomment this in real scenario
	if (accessToken) {
		//step 1- check expiry time for this token
		const { exp } = jwt.decode(accessToken) as JwtPayload; // this will give token expiry time set in cookies

		const expiryTimesInMs = exp * 1000; // will convert expiry time in milliseconds
		const currentTimeInMs = new Date().getTime(); //current time in milliseconds
		const tokenRefreshTime = expiryTimesInMs - 300000; // refresh token when 5 mins (= 300000 ms) left in token expiry
		// const tokenRefreshTime = expiryTimesInMs - 3550000; //for testing - token will expire in 59.16 mins

		//Step 2 - Token has expired and user is not on an unprotected route, send him back to login page
		if (currentTimeInMs >= expiryTimesInMs) {
			console.log('^^^ Token has expired');
			if (!unprotectedRoutes.includes(event.url.pathname)) {
				clearToken(event.cookies, event.locals);
			}
			return redirect(303, '/login');
		} else if (currentTimeInMs >= tokenRefreshTime) {
			// Step 3- check if refresh token will expire shortly in 5 mins or less
			console.log(
				`^^ Token is about to expire in 5 mins at - ${new Date(expiryTimesInMs)}. Token should be refeshed at ${new Date(tokenRefreshTime)}. Current time is ${new Date()}`
			);
			await refreshOrClearToken(event.cookies, event.locals, accessToken);
		} else {
			// step 4- if token is not expired and has more than 5 mins in its expiry, no need to get refresh token, just use current token
			console.log(
				`^^ Token is not expired. It will expire at - ${new Date(expiryTimesInMs)}. Token should be refeshed at ${new Date(tokenRefreshTime)}. Current time is ${new Date()}`
			);
			const { user_id, roles } = jwt.decode(accessToken) as JwtPayload;
			event.locals.userId = user_id;
			event.locals.roles = roles;
			console.log(event.locals);
		}
	}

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

//need bit more refinement to check if user is active and not making any api call, token won't be refreshed
// and when he will make api call, cookie might have expired so will reuire to login again - bad user experience

//need to add logic, if user is active then refresh token should automatically refreshed when only 5 mins left
