import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Navbar } from '../../features/Navbar/Navbar.tsx'

export const Route = createFileRoute('/_authenticated/tasks')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
		<Navbar>Task Management</Navbar>
		<Outlet />
	</div>
}
