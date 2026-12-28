import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './router-utils'
import type { ComponentType } from 'react'

export const createMockRoute = (
	path: string,
	component: ComponentType,
	options: any = {},
) => {
	return createRoute({
		getParentRoute: () => rootRoute,
		path,
		component,
		...options,
	})
}

// Common test components
export function TestComponent({ title = 'Test' }: { title?: string }) {
	return <div data-testid="test-component">{title}</div>
}

export function LoadingComponent() {
	return <div data-testid="loading">Loading...</div>
}

export function ErrorComponent({ error }: { error: unknown }) {
	return (
		<div data-testid="error">
			Error: {error instanceof Error ? error.message : String(error)}
		</div>
	)
}
