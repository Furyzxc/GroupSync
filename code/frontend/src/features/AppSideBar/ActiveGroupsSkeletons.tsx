import {
	SidebarGroup,
	SidebarMenuItem,
	SidebarMenuSkeleton,
} from '../../components/ui/sidebar.tsx'

export const ActiveGroupsSkeletons = () => {
	return (
		<SidebarGroup>
			{Array.from({ length: 5 }).map((_, index) => (
				<SidebarMenuItem key={index}>
					<SidebarMenuSkeleton />
				</SidebarMenuItem>
			))}
		</SidebarGroup>
	)
}
