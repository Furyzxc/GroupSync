import { useLocation } from '@tanstack/react-router'
import { Sidebar, SidebarContent } from '@/components/ui/sidebar';
import { Separator } from '../../components/ui/separator.tsx';
import { useAuth } from '../../shared/hooks/useAuth.ts';
import { ActiveGroups } from './ActiveGroups.tsx';
import { Footer } from './Footer.tsx';
import { Header } from './Header.tsx';
import { MainPages } from './MainPages.tsx';


export function AppSidebar() {
	const { user } = useAuth()
	const location = useLocation()
	return (
		<Sidebar>
			<Header />
			<SidebarContent className='gap-5'>
				<MainPages selected={location.pathname} />
				<div>
					<Separator />
					{user && <ActiveGroups groups={user.groups} />}
				</div>
			</SidebarContent>
			<Footer />
		</Sidebar>
	)
}
