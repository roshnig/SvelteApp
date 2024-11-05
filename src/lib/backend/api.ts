import { PUBLIC_BASE_URL } from '$env/static/public';

export interface MasterErrorDetails {
	message: string;
	service: string;
	date?: string;
	status: {
		code: number;
		description: string;
	};
	details?: string;
}

// ERROR returned from api
export class MasterError extends Error {
	service: string;
	date?: string;
	status: {
		code: number;
		description: string;
	};
	details?: string;

	constructor({ message, service, date, status, details }: MasterErrorDetails) {
		super(message);
		this.name = 'MasterError';
		this.service = service;
		this.date = date;
		this.status = status;
		this.details = details;
	}
}

export interface ApiFetchParams {
	endpoint: string;
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT';
	body?: string | FormData; //formdata when uploading a file
	jwt?: string;
	timeoutMs?: number;
}

/**
 * Async fetch data from backend
 * @param params The parameters for the fetch request
 * @returns A Promise that resolves to the response data of type T, or an error of type MasterError
 */
export async function masterFetch<T>(params: ApiFetchParams): Promise<T> {
	let response: Response;
	const requestOptions: RequestInit = { method: params.method };
	let requestHeaders: HeadersInit = {};

	if (params.body) {
		if (typeof params.body === 'string') {
			requestHeaders = { 'content-type': 'application/json' }; // note - if uploading file, we should not sent this otherwise will get error
		}
		requestOptions.body = params.body;
	}

	if (params.jwt) {
		requestHeaders = { ...requestHeaders, Authorization: `Bearer ${params.jwt}` };
	}

	if (params.timeoutMs) {
		requestOptions.signal = AbortSignal.timeout(params.timeoutMs);
	}
	requestOptions.headers = requestHeaders;

	try {
		console.log('base url request: ' + PUBLIC_BASE_URL + params.endpoint);
		response = await fetch(`${PUBLIC_BASE_URL}${params.endpoint}`, requestOptions);
	} catch (error) {
		console.error('Fetch request error : ', error);
		if (error instanceof DOMException && error.name === 'AbortError') {
			console.error(`Request timed out: `, error);
			throw new Error('The request timed out.'); // this timed out is from our side set timeout and res is not back in that time
		}
		console.error('Fetch request error: ', error);
		throw error;
	}
	const responseText = await response.text();
	console.error('Response: ', responseText);

	if (!response.ok) {
		if (response.headers.get('content-type') !== 'application/json') {
			// in case of gateway timeed out from backend, we get html response containing error message - handle that
			throw new MasterError({
				message: response.statusText,
				service: `${params.endpoint}`,
				status: { code: response.status, description: 'server error' }
			});
		} else if (responseText) {
			const responseJson: MasterErrorDetails = JSON.parse(responseText);
			console.error('Error response json from backend: ', responseJson);
			throw new MasterError(responseJson);
		} else {
			console.error('An Error occured with no response body');
			throw new Error('An error occured with no response body');
		}
	}

	let responseData: T;
	try {
		responseData = responseText ? JSON.parse(responseText) : ({} as T);
	} catch (parseError) {
		console.error('Error parsing response JSON:', parseError);
		throw new Error('failed to parse response');
	}
	console.log('Parsed response data - ', responseData);
	return responseData;
}
