//sets up jest expect matchers
import '@testing-library/jest-dom/vitest';
import { configure } from '@testing-library/dom';
import 'vitest-canvas-mock';

class ResizeObserver {
	observe() {}
	unobserver() {}
	disconnect() {}
}

global.ResizeObserver = ResizeObserver;

configure({
	testIdAttribute: 'data-test'
});
