import { Link, useParams } from '@tanstack/react-router'
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '../../components/ui/sidebar.tsx';
import type { GroupType } from '../Homepage/api/api.ts';
import { cx } from 'class-variance-authority'
import { hashToColor } from '../../lib/hashToColor.ts'


interface Props {
	groups: GroupType[]
}

export const ActiveGroups = ({groups}: Props) => {
	const params = useParams({from: '/_authenticated/group/$id', shouldThrow: false});

	return (
		<SidebarGroup>
			<SidebarGroupLabel>
				ACTIVE GROUPS
			</SidebarGroupLabel>
			<SidebarMenu>
				{groups.map(({ group_id, group_name }) => (
					<SidebarMenuItem key={group_id}>
						<SidebarMenuButton
							isActive={group_id == params?.id}
							render={<Link to={"/group/" + group_id} />}
						>
							<div className={cx("rounded-full w-2 h-2", hashToColor(group_id))}/>
							<div className={cx("text-xs font-normal", group_id != params?.id && "text-gray-500")}>{group_name}</div>
						</SidebarMenuButton>
					</SidebarMenuItem>
				))}
			</SidebarMenu>
		</SidebarGroup>
	)
}
