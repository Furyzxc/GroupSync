import { CalendarClock, FolderOpen, NotepadText } from 'lucide-react'
import { Container } from '../../../components/ui/container.tsx'
import { useAuth } from '../../../shared/hooks/useAuth.ts'
import { Navbar } from '../../Navbar/Navbar.tsx'
import { useDashboardQuery } from '../api/api.ts'
import { InfoCard } from './InfoCard.tsx'
import { ProjectCard } from './ProjectCard.tsx'
import { TaskChecklist } from './TaskChecklist.tsx'
import { UpcomingMeetings } from './UpcomingMeetings.tsx'
import { Header } from './Header.tsx'
import { ApproachingDeadlines } from './ApproachingDeadlines.tsx'

export const Homepage = () => {
	const { user } = useAuth()
	const { isLoading, data } = useDashboardQuery()
	console.log(data)
	if (isLoading) return <div>Loading...</div>
	if (!user || !data) return null

	return (
		<div>
			<Navbar>Home</Navbar>
			<Container>
				<Header name={user.name}/>
				<div className={'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'}>
					<InfoCard
						title={'Active projects'}
						stat={data.projects.length}
						Icon={FolderOpen}
						type={"normal"}
					/>
					<InfoCard
						title={'Pending tasks'}
						stat={data.tasks.length}
						Icon={NotepadText}
						type="warn"
					/>
					<InfoCard
						title={'Upcoming meetings'}
						stat={data.meetings.length}
						Icon={CalendarClock}
						type={"info"}
					/>
				</div>
				<div className={'flex flex-col gap-1'}>
					<div className={'text-lg font-semibold'}>Active projects</div>
					<div
						className={'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'}
					>
						{data.projects.map((p) => (
							<ProjectCard key={p.id} {...p} />
						))}
					</div>
				</div>
				<div className={'grid grid-cols-5 gap-4'}>
					<TaskChecklist tasks={data.tasks} />
					<div className={"col-span-2 gap-4 flex flex-col"}>
						<UpcomingMeetings meetings={data.meetings}/>
						<ApproachingDeadlines deadlines={data.group_deadlines} />
					</div>
				</div>
			</Container>
		</div>
	)
}
