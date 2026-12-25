import { Sidebar, SidebarContent } from '@/components/ui/sidebar'
import { Separator } from '../../components/ui/separator.tsx'
import { useProfileQuery } from '../Homepage'
import { ActiveGroups } from './ActiveGroups.tsx'
import { ActiveGroupsSkeletons } from './ActiveGroupsSkeletons.tsx'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'
import { MainPages } from './MainPages.tsx'
import { useLocation } from '@tanstack/react-router'

export function AppSidebar() {
	const { isLoading, data } = useProfileQuery()
	const location = useLocation()
	return (
		<Sidebar>
			<Header />
			<SidebarContent className='gap-5'>
				<MainPages selected={location.pathname}/>
				<div>
					<Separator />
					{isLoading ? (
						<ActiveGroupsSkeletons />
					) : (
						data && <ActiveGroups groups={data.groups} />
					)}
				</div>
			</SidebarContent>
			<Footer />
		</Sidebar>
	)
}
