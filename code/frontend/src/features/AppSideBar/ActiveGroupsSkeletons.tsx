import {
	SidebarMenu,
	SidebarMenuItem,
	SidebarMenuSkeleton,
} from '../../components/ui/sidebar.tsx'

export const ActiveGroupsSkeletons = () => {
	return (
		<SidebarMenu>
			{Array.from({ length: 5 }).map((_, index) => (
				<SidebarMenuItem key={"sidebar-" + index}>
					<SidebarMenuSkeleton />
				</SidebarMenuItem>
			))}
		</SidebarMenu>
	)
}
