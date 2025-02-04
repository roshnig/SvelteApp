import { masterFetch } from '$lib/backend/api';
import { protectRoute } from '$lib/backend/authUtils';

export const load = async ({ locals, cookies }) => {
	const requiredRoles = ['Admin']; //[('ROLE_USER', 'ROLE_ADMIN')];
	protectRoute(locals.roles, requiredRoles); // so only above roles can access this route, other will get error from err page

	const userData = await masterFetch({
		endpoint: 'users',
		method: 'GET',
		jwt: cookies.get('accessToken')
	});

	const roleData = await masterFetch({
		endpoint: 'users/roles', //'/users/roles',
		method: 'GET',
		jwt: cookies.get('accessToken')
	});

	return { userData, roleData };
};
