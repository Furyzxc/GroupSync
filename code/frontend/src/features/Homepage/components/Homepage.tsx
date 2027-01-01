import { CalendarClock, FolderOpen, NotepadText } from 'lucide-react'
import { Container } from '../../../shared/ui/Container.tsx'
import { useAuth } from '../../../shared/hooks/useAuth.ts'
import { GeneralHeader } from '../../GeneralHeader'
import { Projects } from '../../Projects'
import { Tasks } from '../../TaskManagement/components/Tasks.tsx'
import { useDashboardQuery } from '../api/api.ts'
import { ApproachingDeadlines } from './ApproachingDeadlines.tsx'
import { Header } from './Header.tsx'
import { InfoCard } from './InfoCard.tsx'
import { UpcomingMeetings } from './UpcomingMeetings.tsx'

export const Homepage = () => {
	const { user } = useAuth()
	const { isLoading, data } = useDashboardQuery()

	return (
		<div>
			<GeneralHeader>Home</GeneralHeader>
			<Container>
				<Header hasGroup={data?.data.projects.length != 0} name={user?.name} />
				<div className={'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'}>
					<InfoCard
						title={'Active projects'}
						isLoading={isLoading}
						stat={data?.data.projects.length || 0}
						Icon={FolderOpen}
						type={'normal'}
					/>
					<InfoCard
						title={'Pending tasks'}
						stat={data?.data.tasks && data?.data.tasks.filter(t => !t.completed).length || 0}
						Icon={NotepadText}
						type='warn'
						isLoading={isLoading}
					/>
					<InfoCard
						title={'Upcoming meetings'}
						stat={data?.data.meetings.length || 0}
						Icon={CalendarClock}
						type={'info'}
						isLoading={isLoading}
					/>
				</div>
				<div className={'flex flex-col gap-1'}>
					<div className={'text-lg font-semibold'}>Active projects</div>
					<Projects isLoading={isLoading} projects={data?.data.projects || []} />
				</div>
				<div className={'grid grid-cols-1 lg:grid-cols-5 gap-4'}>
					<Tasks isLoading={isLoading} tasks={data?.data.tasks || []} />
					<div className={'lg:col-span-2 gap-4 flex flex-col'}>
						{data?.data.meetings && <UpcomingMeetings meetings={data.data.meetings} />}
						{data?.data.project_deadlines && (
							<ApproachingDeadlines deadlines={data.data.project_deadlines} />
						)}
					</div>
				</div>
			</Container>
		</div>
	)
}
