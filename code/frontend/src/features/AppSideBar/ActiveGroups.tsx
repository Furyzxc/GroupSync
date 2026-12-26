import { Link, useParams } from '@tanstack/react-router'
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '../../components/ui/sidebar.tsx';
import { cx } from 'class-variance-authority'
import { hashToColor } from '../../lib/hashToColor.ts'
import type { ProjectType } from '../Homepage'

interface Props {
	projects: ProjectType[]
}

export const ActiveGroups = ({projects}: Props) => {
	const params = useParams({from: '/_authenticated/group/$id', shouldThrow: false});

	return (
		<SidebarGroup>
			<SidebarGroupLabel>
				ACTIVE GROUPS
			</SidebarGroupLabel>
			<SidebarMenu>
				{projects.map(({ id, name }) => (
					<SidebarMenuItem key={id}>
						<SidebarMenuButton
							isActive={id == params?.id}
							render={<Link to={"/group/" + id} />}
						>
							<div className={cx("rounded-full w-2 h-2", hashToColor(id))}/>
							<div className={cx("text-xs font-normal", id != params?.id && "text-gray-500")}>{name}</div>
						</SidebarMenuButton>
					</SidebarMenuItem>
				))}
			</SidebarMenu>
		</SidebarGroup>
	)
}
