import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { SidebarProvider, SidebarTrigger } from '../components/ui/sidebar.tsx'
import { AppSidebar } from '../features/AppSideBar/AppSidebar.tsx';


export const Route = createFileRoute('/_authenticated')({
	beforeLoad: ({ context, location }) => {
		if (!context.auth.isAuthenticated) {
			throw redirect({
				to: '/login',
				search: {
					// Save current location for redirect after login
					redirect: location.href,
				},
			})
		}
	},
	component: () => {
		return <SidebarProvider>
			<AppSidebar />
			<main className='w-full'>
				<SidebarTrigger className={"fixed"} />
				<Outlet />
			</main>
		</SidebarProvider>
	},
})
