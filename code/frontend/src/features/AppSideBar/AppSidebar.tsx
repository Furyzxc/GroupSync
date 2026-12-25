import { Link, useLocation } from '@tanstack/react-router'
import { Calendar, CalendarDays, HomeIcon, SquareCheck, UserGroup } from 'lucide-react';
import type { LucideIcon } from 'lucide-react/types';
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';


interface Item {
	name: string
	path: string
	Icon: LucideIcon
}

const MAIN_ITEMS: Item[] = [
	{
		name: 'Home',
		path: '/',
		Icon: HomeIcon,
	},
	{
		name: 'My groups',
		path: '/groups',
		Icon: UserGroup,
	},
	{
		name: 'My timetable',
		path: 'timetable',
		Icon: Calendar,
	},
	{
		name: 'My tasks',
		path: 'tasks',
		Icon: SquareCheck,
	},
	{
		name: 'Meetings',
		path: 'meetings',
		Icon: CalendarDays,
	},
] as const

export function AppSidebar() {
	const location = useLocation()

	return (
		<Sidebar>
			<SidebarHeader>GroupSync</SidebarHeader>
			<SidebarContent>
				<SidebarGroup>
					<SidebarMenu>
						{MAIN_ITEMS.map(({ name, path, Icon }) => (
							<SidebarMenuItem key={name}>
								<SidebarMenuButton isActive={path==location.pathname} render={<Link to={path} />}>
									<Icon />
									{name}
								</SidebarMenuButton>
							</SidebarMenuItem>
						))}
					</SidebarMenu>
				</SidebarGroup>
			</SidebarContent>
			<SidebarFooter>
				<SidebarMenuItem>
					<SidebarMenuButton>
						someuser@mail.dcu.ie
					</SidebarMenuButton>
				</SidebarMenuItem>
			</SidebarFooter>
		</Sidebar>
	)
}
