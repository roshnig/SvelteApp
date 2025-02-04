import type { JwtPayload } from '$lib/models/auth/AuthModel';
//import { type JwtPayload } from 'jsonwebtoken';
import { error, type Cookies } from '@sveltejs/kit';
import jwt from 'jsonwebtoken';

export function storeJWT(cookies: Cookies, accessToken: string): void {
	const { exp } = jwt.decode(accessToken) as unknown as JwtPayload; //as unknown was not there
	cookies.set('accessToken', accessToken, {
		httpOnly: true,
		path: '/',
		secure: process.env.NODE_ENV === 'production',
		sameSite: 'strict',
		expires: new Date(exp * 1000) // multiply to convert seconds to milli
	});
}

export function protectRoute(userRoles: string[], requiredRoles: string[]) {
	if (!userRoles || !requiredRoles.some((requiredRole) => userRoles.includes(requiredRole))) {
		error(401, 'You are not authorised to view this page');
	}
}

export function clearToken(cookies: Cookies, locals: App.Locals) {
	cookies.delete('accessToken', { path: '/' });
	locals.userId = null;
	locals.roles = null;
}
