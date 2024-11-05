import { MasterError, masterFetch, type ApiFetchParams } from './api';
import createFetchMock from 'vitest-fetch-mock';
import { describe, it, expect, vi } from 'vitest';

const fetch = createFetchMock(vi);
fetch.enableMocks();

describe('masterFetch', () => {
	beforeEach(() => {
		fetch.resetMocks();
		fetch.doMock();
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	// it('should pass correct url and method to fetch api', async () => {
	// 	const params: ApiFetchParams = {
	// 		endpoint: '/users',
	// 		method: 'GET'
	// 	};
	// 	const resData = { status: 200 };
	// 	fetch.mockResponseOnce(JSON.stringify(resData));

	// 	const res: Response = await masterFetch(params);
	// 	expect(res).toEqual(resData);
	// 	expect(fetch.requests.length).toEqual(1);
	// 	expect(fetch.requests()[0].url).toEqual('https://myapp.co.uk/users');
	// 	expect(fetch.requests()[0].method).toEqual('GET');
	// });

	// it('should pass correct header to fetch api when jwt is passed', async () => {
	// 	const params: ApiFetchParams = {
	// 		endpoint: '/users',
	// 		method: 'POST',
	// 		body: JSON.stringify({
	// 			firstName: 'test',
	// 			surname: 'G',
	// 			emailAddress: 'test@gmail.com'
	// 		}),
	// 		jwt: 'xyz',
	// 		timeoutMs: 2000
	// 	};

	// 	const resData = { status: 200 };
	// 	fetch.mockResponseOnce(JSON.stringify(resData));

	// 	const res: Response = await masterFetch(params);

	// 	expect(res).toEqual(resData);
	// 	expect(fetch.requests.length).toEqual(1);
	// 	expect(fetch.requests()[0].url).toEqual('https://myapp.co.uk/users');
	// 	expect(fetch.requests()[0].method).toEqual('POST');
	// 	expect(fetch.requests()[0].headers.get('content-type')).toBe('application/json');
	// 	expect(fetch.requests()[0].headers.get('Authorization')).toBe('Bearer xyz');
	// });

	it('should throw an error with a timeout message when the fetch request times out', async () => {
		const params: ApiFetchParams = {
			endpoint: '/users',
			method: 'GET',
			timeoutMs: 1
		};
		fetch.mockAbortOnce();
		expect(() => masterFetch(params)).rejects.toThrowError('The request timed out.'); // match message in masterFetch method
	});

	// it('should throw an error with an empty body message when the api returns no body', async () => {
	// 	const params: ApiFetchParams = {
	// 		endpoint: '/users',
	// 		method: 'GET'
	// 	};
	// 	fetch.mockResponseOnce('', { status: 404, headers: { 'content-type': 'application/json' } });
	// 	expect(() => masterFetch(params)).rejects.toThrowError(
	// 		'An error occured with no response body.'
	// 	); // match message in masterFetch method
	// });

	it('should throw an error when the api response is not application/json', async () => {
		const params: ApiFetchParams = {
			endpoint: '/users',
			method: 'GET'
		};
		fetch.mockResponseOnce('MasterError message', {
			status: 404,
			headers: { 'content-type': 'text/HTML' } //get this error when gateway timeout happens on backend side
		});
		expect(() => masterFetch(params)).rejects.toThrowError(); // message will come from backend in masterFetch method
	});

	// it('should throw an parsing error when not able to parse response json', async () => {
	// 	const params: ApiFetchParams = {
	// 		endpoint: '/users',
	// 		method: 'GET'
	// 	};
	// 	fetch.mockResponseOnce("{'status': 200}");
	// 	expect(() => masterFetch(params)).rejects.toThrowError('Failed to parse response'); // match err message from in masterFetch method
	// });

	it('should return response data with no errors', async () => {
		const params: ApiFetchParams = {
			endpoint: '/users',
			method: 'GET'
		};

		const resData = {
			data: [
				{
					firstName: 'R',
					surname: 'G',
					emailAddress: 'rg@gmail.com',
					id: '123',
					organisation: {
						id: 'xyz',
						name: 'abc',
						active: true,
						maxUsers: 2
					},
					roles: [
						{
							id: 'abcd',
							displayName: 'Admin',
							internalName: 'Admin',
							description: 'abc'
						}
					]
				}
			]
		};

		fetch.mockResponseOnce(JSON.stringify(resData));
		const res: Response = await masterFetch(params);

		expect(res).toEqual(resData);
		expect(() => masterFetch(params)).not.toThrowError();
	});

	it('should throw masterError if response is not ok and returning text message', async () => {
		const params: ApiFetchParams = {
			endpoint: '/users',
			method: 'POST',
			body: JSON.stringify({ emailAddress: 'rg' })
		};

		const resData = JSON.stringify({
			message: 'bad credentials',
			service: 'user-service',
			date: '2024-06-06T12:08:35',
			status: {
				code: 401,
				description: 'Unauthorised'
			}
		});
		fetch.mockResponseOnce(resData, { status: 401 });
		expect(() => masterFetch(params)).rejects.toThrowError(MasterError); // match err message from in masterFetch method
	});
});
