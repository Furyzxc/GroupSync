import { Projects } from '@/features/Projects/Projects.tsx'
import { Outlet } from '@tanstack/react-router'

export const ChatLayout = () => {
	return <div className="grid grid-cols-2 gap-10">
		<Projects/>
		<Outlet />
	</div>
}
