import { useLocation } from '@tanstack/react-router'
import { Sidebar, SidebarContent } from '@/components/ui/sidebar';
import { Separator } from '../../components/ui/separator.tsx';
import { useDashboardQuery } from '../Homepage';
import { ActiveProjectsSkeletons } from './ActiveProjectsSkeletons.tsx';
import { ActiveProjects } from './ActiveProjects.tsx';
import { Footer } from './Footer.tsx';
import { Header } from './Header.tsx';
import { MainPages } from './MainPages.tsx';


export function AppSidebar() {
	const location = useLocation()
	const { isLoading, data } = useDashboardQuery()

	return (
		<Sidebar>
			<Header />
			<SidebarContent className='gap-5'>
				<MainPages selected={location.pathname} />
				<div>
					<Separator />
					{isLoading ? (
						<ActiveProjectsSkeletons />
					) : (
						data && <ActiveProjects projects={data.data.projects} />
					)}
				</div>
			</SidebarContent>
			<Footer />
		</Sidebar>
	)
}
