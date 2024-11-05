import { render, screen, fireEvent } from '@testing-library/svelte';
import '@testing-library/jest-dom';
import Button from '$lib/components/Button/Button.svelte';
import { describe } from 'vitest';
import { ComponentSize } from '$lib/enums/ComponentSize.enum';
import FetchIcon from 'svelte-material-icons/TrayArrowDown.svelte';

describe('Button component tests', () => {
	it('renders the default as primary styled button', () => {
		const { getByRole } = render(Button);
		const button = getByRole('button');
		expect(button).toHaveClass('btn-primary');
		expect(button).toHaveClass('bg-gradient-to-b from-accent from-5% to-primary to-85%');
		expect(button).toHaveClass('btn-md text-base');
		expect(button).toHaveAttribute('type', 'button');
	});

	it('renders a secondary variant', () => {
		const { getByRole } = render(Button, { variant: 'secondary' });
		const button = getByRole('button');
		expect(button).toHaveClass('from-cyan-50 from-5% to-teal-900 to-85% text-[#022D42]');
	});

	it('applies the disabled state', () => {
		const { getByRole } = render(Button, { disabled: true });
		const button = getByRole('button');
		expect(button).toHaveClass('btn-disabled');
		expect(button).toHaveClass('cursor-not-allowed pointer-events-none');
	});

	it('applies the error state', () => {
		const { getByRole } = render(Button, { error: true });
		const button = getByRole('button');
		expect(button).toHaveClass('btn-error');
	});

	it('applies the warning state', () => {
		const { getByRole } = render(Button, { warning: true });
		const button = getByRole('button');
		expect(button).toHaveClass('btn-warning');
	});

	it('fires click event', async () => {
		const handleClick = jest.fn();
		const { getByRole, component } = render(Button);
		component.$on('click', handleClick);

		const button = getByRole('button');
		await fireEvent.click(button);

		expect(handleClick).toHaveBeenCalled();
	});

	it('spinner is rendered when loading is true', () => {
		render(Button, { loading: true, size: ComponentSize.Large });
		expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
	});

	it('spinner is not rendered when loading is false', () => {
		render(Button, { loading: false, size: ComponentSize.Large });
		expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument();
	});

	it('renders spinner size as per btn size', () => {
		render(Button, { loading: true, size: ComponentSize.Large });
		expect(screen.getByTestId('loading-spinner')).toHaveClass('loading loading-spinner loading-lg');
		expect(screen.getByTestId('loading-spinner')).not.toHaveClass(
			'loading loading-spinner loading-md'
		);
	});

	it('does not render the icon when it is not passed in', () => {
		render(Button);
		expect(screen.getByTestId('icon')).toHaveClass('hidden');
	});

	it('does render the icon in button when it is passed in', () => {
		render(Button, { slots: { icon: FetchIcon } });
		expect(screen.getByTestId('icon')).toBeInTheDocument();
	});
});
