import { Link, useParams } from '@tanstack/react-router';
import { cx } from 'class-variance-authority'
import {
	SidebarGroup,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from '../../components/ui/sidebar.tsx'
import { hashToRevColor } from '../../lib/hashToColor.ts'
import type { ProjectType } from '../Homepage'


interface Props {
	projects: ProjectType[]
}

export const ActiveProjects = ({ projects }: Props) => {
	const params = useParams({
		from: '/_authenticated/projects/$projectId',
		shouldThrow: false,
	})

	return (
		<SidebarGroup>
			<SidebarGroupLabel>ACTIVE PROJECTS</SidebarGroupLabel>
			<SidebarMenu>
				{projects.map(({ id, name }) => (
					<SidebarMenuItem key={id}>
						<SidebarMenuButton
							isActive={id == params?.projectId}
							render={<Link to={'/projects/$projectId'} params={{projectId: id}} />}
						>
							<div
								className={cx('rounded-full w-2 h-2', hashToRevColor(id).bg)}
							/>
							<div
								className={cx(
									'text-xs font-normal',
									id != params?.projectId && 'text-gray-500'
								)}
							>
								{name}
							</div>
						</SidebarMenuButton>
					</SidebarMenuItem>
				))}
			</SidebarMenu>
		</SidebarGroup>
	)
}
