import { Link } from '@tanstack/react-router'
import {
	SidebarGroup,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from '../../components/ui/sidebar.tsx'
import { MAIN_PAGES } from '../constants/main_pages.ts'
import { cx } from 'class-variance-authority'

interface Props {
	selected: string
}

export const MainPages = ({ selected }: Props) => {
	return (
		<SidebarGroup>
			<SidebarMenu>
				{MAIN_PAGES.map(({ name, path, Icon }) => (
					<SidebarMenuItem key={name}>
						<SidebarMenuButton
							isActive={path == selected}
							render={<Link to={path} />}
						>
							<Icon />
							<div className={cx("text-xs font-normal", path != selected && "text-gray-500")}>{name}</div>
						</SidebarMenuButton>
					</SidebarMenuItem>
				))}
			</SidebarMenu>
		</SidebarGroup>
	)
}
