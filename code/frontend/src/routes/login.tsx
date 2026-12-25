import { createFileRoute, lazyRouteComponent, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/login')({
	validateSearch: (search) => ({
		redirect: (search.redirect as string) || '/',
	}),
	beforeLoad: ({ context, search }) => {
		console.log(2)
		// Redirect if already authenticated
		if (context.auth.isAuthenticated) {
			throw redirect({ to: search.redirect })
		}
	},
	component: lazyRouteComponent(
		() => import('@/features/Login/Login.tsx'),
		'Login'
	),
})
