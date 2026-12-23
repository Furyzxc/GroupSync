import { Outlet } from 'react-router'
import { Navbar } from '@/features/Navbar/Navbar.tsx'

export const MainLayout = () => {
	return (
		<main>
			<Navbar />
			<Outlet />
		</main>
	)
}
