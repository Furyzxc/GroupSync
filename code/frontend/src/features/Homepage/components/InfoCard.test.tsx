import {
	createBrowserHistory,
	type RouterHistory,
} from '@tanstack/react-router'
import { cleanup, render, screen } from '@testing-library/react'
import { PlusIcon } from 'lucide-react'
import {
	afterAll,
	afterEach,
	beforeEach,
	describe,
	expect,
	it,
	vi,
} from 'vitest'
import { InfoCard } from './InfoCard.tsx'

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
	vi.clearAllMocks()
})

const SAMPLE_TITLE = 'This is card'

describe('InfoCard', () => {
	it('displays proper values', () => {
		render(
			<InfoCard
				isLoading={false}
				Icon={PlusIcon}
				title={SAMPLE_TITLE}
				stat={3}
			/>
		)

		expect(screen.getByText(SAMPLE_TITLE)).toBeInTheDocument()
		expect(screen.getByText(3)).toBeInTheDocument()
	})

	it('Not displays statistics info while loading but displays title', () => {
		render(
			<InfoCard
				isLoading={true}
				Icon={PlusIcon}
				title={SAMPLE_TITLE}
				stat={3}
			/>
		)

		expect(screen.getByText(SAMPLE_TITLE)).toBeInTheDocument()
		expect(screen.queryByText(3)).not.toBeInTheDocument()
	})
})
