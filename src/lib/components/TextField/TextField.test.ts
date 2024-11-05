import { render, screen, fireEvent } from '@testing-library/svelte';
import TextField from '$lib/components/TextField/TextField.svelte';
import userEvent from '@testing-library/user-event';
import { describe } from 'vitest';

describe('TextField component tests', () => {
	it('renders text field when only id is passed', async () => {
		render(TextField, { props: { id: 'test' } });
		expect(screen.getByTestId('test')).toBeInTheDocument();
		expect(screen.getByPlaceholderText('test')).toBeInTheDocument();
		expect(screen.getByTestId('test')).toHaveAttribute('type', 'text');
		expect(screen.getByTestId('test')).toHaveAttribute('aria-label', 'test');
	});

	//label tests
	it('renders correct label for text field when passed in props', async () => {
		const { container } = render(TextField, { props: { id: 'test', type: 'text', label: 'Test' } });
		expect(await screen.findByLabelText('Test')).toBeInTheDocument();
		expect(container.getElementsByClassName('label').length).toBe(1);
	});
	it('renders no label for text field when not passed in props', async () => {
		const { container } = render(TextField, {
			props: { id: 'test', type: 'text', placeholder: 'placeholder..' }
		});
		expect(container.getElementsByClassName('label').length).toBe(0);
	});

	//placeholder test cases
	it('renders default placeholder when not passed in props', async () => {
		render(TextField, { props: { id: 'test' } });
		expect(screen.getByPlaceholderText('test')).toBeInTheDocument();
	});
	it('renders custom placeholder when passed in props', async () => {
		render(TextField, { props: { id: 'test', placeholder: 'custom placeholder' } });
		expect(screen.getByPlaceholderText('custom placeholder')).toBeInTheDocument();
	});

	//password type
	it('renders show/hide icon when type is password', async () => {
		render(TextField, { props: { id: 'test', label: 'Test', type: 'password' } });
		const toggleBtn = screen.getByTestId('test-password-visibility-toggle');
		const inputField = screen.getByTestId('test');

		expect(toggleBtn).toBeInTheDocument();

		//EyeIcon Clicked, password should be shown in text
		await fireEvent.click(toggleBtn);
		expect(inputField).toHaveAttribute('type', 'text');

		//EyeIcon Clicked again, password should be hidden
		await fireEvent.click(toggleBtn);
		expect(inputField).toHaveAttribute('type', 'password');
	});

	//input state change when click in
	it('change to active state when clicked', async () => {
		render(TextField, { props: { id: 'test', label: 'Test' } });
		render(TextField, { props: { id: 'test1', label: 'Test1' } });

		const input = screen.getByTestId('test');
		const input1 = screen.getByTestId('test1');

		input.focus();
		expect(input).toHaveFocus();
		expect(input1).not.toHaveFocus();

		const styles = getComputedStyle(input);
		userEvent.click(input);
		expect(getComputedStyle(input)).not.toBe(styles);
	});

	//formatter
	it('should format value correctly if passed in', async () => {
		const format = (value: string) => value.toUpperCase();

		render(TextField, {
			props: { id: 'test', label: 'Test', value: 'testing format', format: format }
		});

		expect(screen.getByTestId('test')).toHaveValue('TESTING FORMAT');
	});
});
