import { createBrowserRouter } from 'react-router'
import { AuthGuard, GuestGuard } from '@/app/routerGuards.tsx'
import { GroupChat } from '@/features/GroupChat/GroupChat.tsx'
import { Homepage } from '@/features/Homepage/Homepage.tsx'
import { Projects } from '@/features/Projects/Projects.tsx'
import { MainLayout } from '@/shared/layouts/MainLayout.tsx'
import { Login } from '../features/Login/Login.tsx'

const protectedRoutes = [
	{
		Component: Homepage,
		path: '/',
	},
	{
		Component: Projects,
		path: '/projects',
	},
	{
		Component: GroupChat,
		path: '/project/:id',
	},
]

const guestRoutes = [
	{
		Component: Login,
		path: '/login',
	},
]

export const router = createBrowserRouter([
	{
		Component: MainLayout,
		children: [
			{
				Component: GuestGuard,
				children: protectedRoutes,
			},
			{
				Component: AuthGuard,
				children: guestRoutes,
			},
		],
	},
])
