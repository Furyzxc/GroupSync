import { createRootRouteWithContext, lazyRouteComponent, Outlet } from '@tanstack/react-router'
import { Navbar } from '@/features/Navbar/Navbar.tsx'

interface AuthState {
	isAuthenticated: boolean
	user: { id: string; email: string } | null
	logout: () => void
}

interface MyRouterContext {
	auth: AuthState
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
	component: () => (
		<div>
			<Navbar />
			<Outlet />
		</div>
	),
	notFoundComponent: lazyRouteComponent(() => import("@/features/NotFound/NotFound.tsx"), "NotFound")
})
