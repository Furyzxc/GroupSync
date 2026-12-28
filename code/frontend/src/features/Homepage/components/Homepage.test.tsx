import type { RouterHistory } from '@tanstack/react-router'
import { createBrowserHistory } from '@tanstack/react-router'
import { cleanup, screen } from '@testing-library/react'
import { afterAll, afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { createMockRoute } from '../../../test/mock-routes.tsx'
import { renderWithRouter } from '../../../test/router-utils.tsx'
import { Homepage } from './Homepage.tsx'

let history: RouterHistory

beforeEach(() => {
	history = createBrowserHistory()
	expect(window.location.pathname).toBe('/')
})

afterEach(() => {
	history.destroy()
	window.history.replaceState(null, 'root', '/')
	vi.clearAllMocks()
	vi.resetAllMocks()
	cleanup()
})

afterAll(() => {
	vi.clearAllMocks();
});

const mocks = vi.hoisted(() => ({
	useAuth: vi.fn(),
	useDashboardQuery: vi.fn(),
}))

vi.mock('../../../shared/hooks/useAuth.ts', () => ({
	useAuth: mocks.useAuth
}))

vi.mock('../api/api.ts', () => ({
	useDashboardQuery: mocks.useDashboardQuery
}))

describe('Router Component Testing', () => {
	const {useAuth, useDashboardQuery} = mocks

	const setup = () => {
		const indexRoute = createMockRoute('/', Homepage)

		renderWithRouter({ routes: [indexRoute] })
	}

	test('Should greet the user', async () => {
		useAuth.mockReturnValue({user: {name: "John"}})
		useDashboardQuery.mockReturnValue({isLoading: false})

		setup()

		const message = await screen.findByRole('greeting-message')
		expect(message).toBeInTheDocument()
		expect(message).toHaveTextContent("Welcome back, John")
	})

	test("Does not display schedule meeting button if user is not in any group", async () => {
		useAuth.mockReturnValue({user: {name: "John"}})
		useDashboardQuery.mockReturnValue({isLoading: false, data: {projects: []}})

		expect(screen.queryByRole("schedule-meeting")).not.toBeInTheDocument()
	})
})
