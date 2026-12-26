import { Link, useLocation } from '@tanstack/react-router';
import { cx } from 'class-variance-authority'
import { UserAvatar } from '../../components/ui/avatar.tsx'
import { Separator } from '../../components/ui/separator.tsx';
import { SidebarFooter, SidebarMenuButton, SidebarMenuItem } from '../../components/ui/sidebar.tsx';
import { hashToRevColor } from '../../lib/hashToColor.ts';
import { useAuth } from '../../shared/hooks/useAuth.ts';


export const Footer = () => {
	const { user } = useAuth()
	const location = useLocation()
	if (!user) return null
	const colors = hashToRevColor(user.id)
	return (
		<SidebarFooter>
			<Separator />
			<SidebarMenuItem>
				<SidebarMenuButton
					className={'mt-2'}
					isActive={location.pathname == '/profile'}
					render={<Link to={'/profile'} />}
				>
					<UserAvatar name={user.name} className={cx(colors.bg, colors.text)} />
					<div>
						<div className={'font-medium'}>{user.name}</div>
						<div className='text-gray-500 text-xs font-normal'>
							{user.email}
						</div>
					</div>
				</SidebarMenuButton>
			</SidebarMenuItem>
		</SidebarFooter>
	)
}
