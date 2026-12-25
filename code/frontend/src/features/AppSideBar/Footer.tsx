import { Link, useLocation } from '@tanstack/react-router'
import { Avatar, AvatarFallback } from '../../components/ui/avatar.tsx';
import { SidebarFooter, SidebarMenuButton, SidebarMenuItem } from '../../components/ui/sidebar.tsx';
import { useAuth } from '../../shared/hooks/useAuth.ts';
import { Separator } from '../../components/ui/separator.tsx'

export const Footer = () => {
	const { user } = useAuth()
	const location = useLocation()

	return (
		<SidebarFooter>
			<Separator />
			<SidebarMenuItem>
				<SidebarMenuButton className={"mt-2"} isActive={location.pathname == "/profile"} render={<Link to={'/profile'} />}>
					<Avatar>
						<AvatarFallback className={"bg-indigo-700 text-white"}>
							{user?.name.slice(0, 2).toUpperCase()}
						</AvatarFallback>
					</Avatar>
					<div>
						<div className={"font-medium"}>{user?.name}</div>
						<div className="text-gray-500 text-xs font-normal">{user?.email}</div>
					</div>
				</SidebarMenuButton>
			</SidebarMenuItem>
		</SidebarFooter>
	)
}
