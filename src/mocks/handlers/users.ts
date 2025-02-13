import { http } from 'msw';
import { PUBLIC_BASE_URL } from '$env/static/public';
import jwt, { type JwtPayload } from 'jsonwebtoken';

import analystUser from '../data/users/users-auth-analyst.json';
import adminUser from '../data/users/users-auth-analyst.json';

import { MasterError } from '$lib/backend/api';

type LoginRequestBody = {
	username: string;
	password: string;
};

const generateToken = (userData: {
	organistaion: { id: string };
	id: string;
	roles: { internalName: string }[];
	username: string;
}) => {
	return jwt.sign(
		{
			organisation_id: userData.organistaion.id,
			user_id: userData.id,
			roles: [userData.roles[0].internalName, userData.roles[1].internalName],
			sub: userData.username,
			iat: Math.floor(Date.now() / 1000),
			exp: Math.floor(Date.now() / 1000) + 3600 //expires in 1 hour
		},
		'mock-secret'
	);
};

/*********** Will mock all user api end points here in this file ************ */

export const userHandlers = [
	// api endpoint /users/auth
	http.post<LoginRequestBody>(PUBLIC_BASE_URL + '/users/auth', async ({ request }) => {
		const loginData = (await request.json()) as LoginRequestBody;
		let userData;

		if (loginData.username === 'testanalyst' && loginData.password === 'Password1!') {
			userData = analystUser;
		} else if (loginData.username === 'testadmin' && loginData.password === 'Password1!') {
			userData = adminUser;
		} else {
			throw new MasterError({
				message: 'Unauthorized',
				service: '/users/auth',
				status: { code: 401, description: 'Unauthorized user!' }
			});
		}

		//if login user is correctthen generate token using that user data
		const token = generateToken(userData);
		const userAuthData = {
			jwtToken: token,
			userDTO: userData
		};

		return new Response(JSON.stringify(userAuthData), {
			status: 200,
			headers: { 'content-Type': 'application/json' }
		});
	}),

	//****** api endpoint /users/me - provides refresh token  ***** */
	http.get(PUBLIC_BASE_URL + '/users/me', async ({ request }) => {
		const authHeader = request.headers.get('Authorization');

		if (authHeader && authHeader.includes('Bearer ')) {
			const existingToken = authHeader.split(' ')[1];
			const { roles } = jwt.decode(existingToken) as JwtPayload;

			let userData = roles.includes('ROLE_ANALYST') ? analystUser : adminUser;

			//generate token using that user data
			const token = generateToken(userData);
			const userMeData = {
				refreshToken: token,
				userDTO: userData
			};

			return new Response(JSON.stringify(userMeData), {
				status: 200,
				headers: { 'content-Type': 'application/json' }
			});
		} else {
			return new Response(null, { status: 401 });
		}
	})
];
