import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import { AuthProvider } from './auth.tsx'
import { router } from './router.tsx'
import { useAuth } from '@/shared/hooks/useAuth.ts'

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: Infinity,
			refetchOnReconnect: false,
			refetchOnMount: false,
			refetchOnWindowFocus: false,
		},
	},
})


function InnerApp() {
	const auth = useAuth()

	return <RouterProvider router={router} context={{ auth }} />
}

export function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<AuthProvider>
				<InnerApp />
			</AuthProvider>
		</QueryClientProvider>
	)
}


// @ts-ignore
window.client = queryClient
