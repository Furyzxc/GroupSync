import {
	createRootRouteWithContext,
	lazyRouteComponent,
	Outlet,
} from '@tanstack/react-router'

interface AuthState {
	isAuthenticated: boolean
	user: { id: string; email: string } | null
	logout: () => void
}

interface MyRouterContext {
	auth: AuthState
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
	component: Outlet,
	notFoundComponent: lazyRouteComponent(
		() => import('@/features/NotFound/NotFound.tsx'),
		'NotFound'
	),
})
