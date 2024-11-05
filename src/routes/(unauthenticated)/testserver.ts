// import { MasterError, masterFetch } from '$lib/backend/api';
// import { json } from '@sveltejs/kit';

// /* we need this file because client side components can not directly call masterFetch function. Only server side
//    components can call masterFetch. Because of this reason clientside components need some method in
//    server side which can be called inside client side component.
//    Here all GET/POST/PUT calls from clientside component will be automatically come to this page to fetch data for client.
// */
// export const GET = async ({ request }) => {
// 	//{ request, cookies }
// 	const endpoint = request.url.split('/?').pop();
// 	console.log(endpoint);

// 	try {
// 		const data = await masterFetch({
// 			endpoint: endpoint,
// 			method: 'GET'
// 			//jwt: cookies.get('accessToken')   // in autheticated routes, we need to pass jwt
// 		});
// 		console.log(data);
// 		return json(data);
// 	} catch (error) {
// 		if (error instanceof MasterError) {
// 			console.log(error);
// 			return new Response(JSON.stringify({ message: error.message }), {
// 				status: error.status.code
// 			});
// 		}
// 		return new Response(JSON.stringify({ message: 'Server error' }), { status: 500 });
// 	}
// };

// export const POST = async ({ request }) => {
// 	const endpoint = request.url.split('/?').pop();
// 	console.log(endpoint);

// 	let body;
// 	if (endpoint === '/custom/fileupload') {
// 		const formData = await request.formData();
// 		const file = formData.get('file') as File;
// 		body = new FormData();
// 		body.append('file', file); // in case of upload file
// 	} else {
// 		body = await request.json();
// 		body = JSON.stringify(body);
// 		console.log('** Input Data ** - ', body);
// 	}

// 	try {
// 		const data = await masterFetch({
// 			endpoint: endpoint,
// 			method: 'POST',
// 			//jwt: cookies.get('accessToken'),
// 			body: body
// 		});
// 		console.log(data);
// 		return json(data);
// 	} catch (error) {
// 		if (error instanceof MasterError) {
// 			console.log(error);
// 			return new Response(JSON.stringify({ message: error.message }), {
// 				status: error.status.code
// 			});
// 		}
// 		return new Response(JSON.stringify({ message: 'Server error' }), { status: 500 });
// 	}
// };

// export const PUT = async ({ request }) => {
// 	const endpoint = request.url.split('/?').pop();
// 	console.log(endpoint);

// 	let body = await request.json();

// 	try {
// 		const data = await masterFetch({
// 			endpoint: endpoint,
// 			method: 'PUT',
// 			//jwt: cookies.get('accessToken'),
// 			body: JSON.stringify(body)
// 		});
// 		console.log(data);
// 		return json(data);
// 	} catch (error) {
// 		if (error instanceof MasterError) {
// 			console.log(error);
// 			return new Response(JSON.stringify({ message: error.message }), {
// 				status: error.status.code
// 			});
// 		}
// 		return new Response(JSON.stringify({ message: 'Server error' }), { status: 500 });
// 	}
// };

// /** @type {import('./$types').RequestHandler} */
// export async function fallback({ request }) {
// 	console.log('****** INSIDE FALLBACK ******');
// 	return new Response(
// 		JSON.stringify({
// 			message: `Fallback error for method ${request.method}. pls add this method implementation in server.ts file`
// 		}),
// 		{ status: 500 }
// 	);
// }
