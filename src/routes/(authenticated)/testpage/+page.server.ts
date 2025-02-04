import { masterFetch } from '$lib/backend/api';

export const load = async ({ locals, cookies }) => {
	//const requiredRoles = ['ROLE_USER', 'ROLE_ADMIN'];
	const userData = await masterFetch({
		endpoint: 'users',
		method: 'GET'
		//jwt: cookies.get('accessToken')
	});

	console.log(userData);
	// const roleData = await masterFetch({
	// 	endpoint: '/users/roles',
	// 	method: 'GET',
	// 	//jwt: cookies.get('accessToken')
	// });
	return { userData }; //, roleData
};
