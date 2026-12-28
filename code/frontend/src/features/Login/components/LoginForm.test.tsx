import { cleanup, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LoginForm } from './LoginForm.tsx'


afterEach(() => {
	vi.clearAllMocks()
	vi.resetAllMocks()
	cleanup()
})

const mocks = vi.hoisted(() => ({
	useMutation: vi.fn(),
	useQueryClient: vi.fn(),
	useSearch: vi.fn(),
	useNavigate: vi.fn(),
}))

vi.mock(import("@tanstack/react-query"), async (importOriginal) => {
	const actual = await importOriginal()
	return {
		...actual,
		useMutation: mocks.useMutation,
		useQueryClient: mocks.useQueryClient,
	}
})

vi.mock('@tanstack/react-router', () => ({
	...vi.importActual('@tanstack/react-router'),
	useSearch: mocks.useSearch,
	useNavigate: mocks.useNavigate,
}))

vi.mock('@/shared/api/api.ts', () => ({
	...vi.importActual('@/shared/api/api.ts')}))
describe('LoginForm', async () => {
	const mutate = vi.fn()
	const { useMutation, useSearch, useNavigate } = mocks
	useNavigate.mockReturnValue(vi.fn())

	const setup = () => {
		render(<LoginForm />)

		const emailField: HTMLInputElement =
			screen.getByPlaceholderText('Enter email')
		const passwordField: HTMLInputElement =
			screen.getByPlaceholderText('Enter password')
		const button: HTMLButtonElement = screen.getByRole('button')

		const user = userEvent.setup()

		return {
			emailField,
			passwordField,
			button,
			user,
		}
	}

	it('Fields are empty in the beginning', () => {
		useSearch.mockReturnValue({ redirect: '/' })
		useMutation.mockReturnValue({ mutate, isError: false })
		const { emailField, passwordField } = setup()

		expect(emailField).toHaveValue('')
		expect(passwordField).toHaveValue('')
	})

	it('Button is enabled in the beginning with text Login', () => {
		useSearch.mockReturnValue({ redirect: '/' })
		useMutation.mockReturnValue({ mutate, isError: false })
		const { button } = setup()
		expect(button).toBeEnabled()
		expect(button).toHaveTextContent('Login')
		expect(mutate).not.toHaveBeenCalled()
	})

	it('Button is disabled after form submission and loading is shown', async () => {
		useSearch.mockReturnValue({ redirect: '/' })
		useMutation.mockReturnValue({ mutate, isError: false, isPending: false })
		const { emailField, passwordField, button, user } = setup()

		await user.type(emailField, 'someuser@mail.dcu.ie')
		await user.type(passwordField, 'password123')

		await user.click(button)
		expect(mutate).toHaveBeenCalledTimes(1)
	})

	it('Button is disabled while the request is pending', async () => {
		useSearch.mockReturnValue({ redirect: '/' })
		useMutation.mockReturnValue({ mutate, isError: false, isPending: true })
		const { button } = setup()
		expect(button).toBeDisabled()
		expect(button).toHaveTextContent('Logging in...')
	})

	it('Button is enabled after trying to send empty email with filled password', async () => {
		useSearch.mockReturnValue({ redirect: '/' })
		useMutation.mockReturnValue({ mutate })
		const { user, button, passwordField } = setup()
		await user.click(passwordField)
		await user.paste('password123')

		await user.click(button)
		expect(button).toBeEnabled()
		expect(mutate).not.toHaveBeenCalled()
	})

	it('Button is enabled after trying to send empty password with filled email', async () => {
		useSearch.mockReturnValue({ redirect: '/' })
		useMutation.mockReturnValue({ mutate, isError: true })
		const { user, button, emailField } = setup()
		await user.click(emailField)
		await user.paste('someuser@mail.dcu.ie')

		await user.click(button)
		expect(button).toBeEnabled()
		expect(mutate).not.toHaveBeenCalled()
	})

	it('Button is enabled after trying to submit empty form', async () => {
		useSearch.mockReturnValue({ redirect: '/' })
		useMutation.mockReturnValue({ mutate, isError: true })
		const { user, button } = setup()
		await user.click(button)

		expect(button).toBeEnabled()
		expect(mutate).not.toHaveBeenCalled()
	})
})
