import { useLocation } from '@tanstack/react-router';
import { Sidebar, SidebarContent } from '@/components/ui/sidebar'
import { Separator } from '../../components/ui/separator.tsx'
import { useDashboardQuery } from '../Homepage'
import { ActiveGroups } from './ActiveGroups.tsx'
import { ActiveGroupsSkeletons } from './ActiveGroupsSkeletons.tsx'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'
import { MainPages } from './MainPages.tsx'


export function AppSidebar() {
	const location = useLocation()
	const { isLoading, data } = useDashboardQuery()
	console.log(data)
	return (
		<Sidebar>
			<Header />
			<SidebarContent className='gap-5'>
				<MainPages selected={location.pathname} />
				<div>
					<Separator />
					{isLoading ? (
						<ActiveGroupsSkeletons />
					) : (
						data && <ActiveGroups projects={data.projects} />
					)}
				</div>
			</SidebarContent>
			<Footer />
		</Sidebar>
	)
}
