import { createMemoryHistory, createRootRoute, createRouter, Outlet, RouterProvider } from '@tanstack/react-router';
import { render, type RenderOptions } from '@testing-library/react'


// Create a root route for testing
export const rootRoute = createRootRoute({
	component: () => <Outlet />,
})

// Test router factory
export function createTestRouter(routes: any[], initialLocation = '/') {
	const routeTree = rootRoute.addChildren(routes)




	return createRouter({
		routeTree,
		history: createMemoryHistory({
			initialEntries: [initialLocation],
		}),
	})
}

// Custom render function with router
interface RenderWithRouterOptions extends Omit<RenderOptions, 'wrapper'> {
	router?: any
	initialLocation?: string
	routes?: any[]
}

export function renderWithRouter({
		router,
		initialLocation = '/',
		routes = [],
	}: RenderWithRouterOptions = {},
) {
	if (!router && routes.length > 0) {
		router = createTestRouter(routes, initialLocation)
	}

	if (!router) {
		throw new Error(
			'Router is required. Provide either a router or routes array.',
		)
	}

	return render(<RouterProvider router={router} />)
}
