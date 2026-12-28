import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Deadline } from './Deadline.tsx'

const mocks = vi.hoisted(() => ({
	Link: vi.fn()
}))

vi.mock(import("@tanstack/react-router"), () => ({
	Link: mocks.Link
}))

const SAMPLE_TITLE = 'Software Deadline'

describe('Deadline', () => {
	const {Link } = mocks
	it('Displays proper title and difficulty', () => {
		Link.mockImplementation(({children}) => <div>{children}</div>)
		render(
			<Deadline
				task_difficulty={9}
				project_id={'some-id'}
				id={'d-1'}
				name={SAMPLE_TITLE}
				deadline={new Date().toString()}
			/>
		)

		expect(screen.getByText(SAMPLE_TITLE)).toBeInTheDocument()
		expect(screen.getByText('Extreme')).toBeInTheDocument()
	})
})
