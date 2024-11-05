import { describe, it, expect, vi } from 'vitest';
import { type Cookies } from '@sveltejs/kit';
import { clearToken, protectRoute } from './authUtils';

vi.mock('@sveltejs/kit', () => ({
	error: (status: number, message: string) => {
		const error = new Error(message);
		//eslint-disable-next-line @typescript-eslint/no-explicit-any
		(error as any).status = status;
		throw error;
	}
}));

vi.mock('jsonwebtoken', () => ({
	decode: vi.fn()
}));

describe('protectRoute', () => {
	// it('should throw an error if user roles do not match requiredRoles ', () => {
	// 	const userRoles = ['ROLE_USER'];
	// 	const requiredRoles = ['ROLE_STUDENT', 'ROLE_ADMIN'];
	// 	expect(() => protectRoute(userRoles, requiredRoles)).toThrow(
	// 		'You are not authorised to view this page.'
	// 	);
	// });

	it('should not throw an error if user roles match requiredRoles ', () => {
		const userRoles = ['ROLE_USER', 'ROLE_STUDENT', 'ROLE_ADMIN'];
		const requiredRoles = ['ROLE_STUDENT', 'ROLE_ADMIN'];
		expect(() => protectRoute(userRoles, requiredRoles)).not.toThrow();
	});
});

describe('clearToken', () => {
	it('should delete the token cookies and clear locals', () => {
		const cookies = {
			delete: vi.fn()
		} as unknown as Cookies;

		const locals = {
			userId: 'abcd',
			roles: ['ROLE_STUDENT', 'ROLE_ADMIN']
		};

		clearToken(cookies, locals);
		expect(cookies.delete).toHaveBeenCalledWith('accessToken', { path: '/' });
		expect(locals.userId).toBeNull();
		expect(locals.roles).toBeNull();
	});
});
