import { describe, it, expect, vi } from 'vitest';
import createFetchMock from 'vitest-fetch-mock';
import FetchDataEveryMinute from './FetchDataEveryMinute.svelte';
import { render } from '@testing-library/svelte';

const fetch = createFetchMock(vi);
fetch.enableMocks();

describe('my component', () => {
	beforeEach(() => {
		fetch.resetMocks();
		fetch.doMock();
		vi.useFakeTimers();
		render(FetchDataEveryMinute);
	});

	afterEach(() => {
		vi.useRealTimers();
		vi.resetAllMocks();
	});

	it('should xxxxx', async () => {
		const resData = { runStatus: 'TERMINATED', id: 'abc' };
		fetch.mockResponseOnce(JSON.stringify(resData), { status: 200 }); //check response format coming from your api
	});
});
