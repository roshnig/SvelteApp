import { render, screen, fireEvent } from '@testing-library/svelte';
import TextField from '$lib/components/TextField/TextField.svelte';
import { describe } from 'vitest';

describe('TextField component tests', () => {
	it('renders text field', () => {
		render(TextField, { props: { id: 'test', label: 'test label' } });
		expect(screen.getByLabelText('test label')).toBeInTheDocument();
	});
});
