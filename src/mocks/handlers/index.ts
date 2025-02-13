import type { HttpHandler } from 'msw';
import { userHandlers } from './users';

export const handlers: HttpHandler[] = [...userHandlers];

/**** we need to create files for each api route same as did for users then add those handlers here *** */
// export const handlers : HttpHandler[] = [...userHandlers, ...anotherHandlers, ...AnothHandlers];

//set env variable in .env file

// then in hooks file add logic to listen msw server instead of normal api
// import { MSW_ENABLED } from '$env/static/private';

// if (MSW_ENABLED === 'true') {
// 	mswServer.listen(); //insted of real api, this hook will listen mock api data and routes
// }
