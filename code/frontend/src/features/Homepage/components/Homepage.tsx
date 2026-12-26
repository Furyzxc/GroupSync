import { CalendarClock, FolderOpen, NotepadText } from 'lucide-react';
import { Container } from '../../../components/ui/container.tsx';
import { useAuth } from '../../../shared/hooks/useAuth.ts';
import { Navbar } from '../../Navbar/Navbar.tsx';
import { useDashboardQuery } from '../api/api.ts'
import { ApproachingDeadlines } from './ApproachingDeadlines.tsx'
import { EmptyProjects } from './EmptyProjects.tsx'
import { Header } from './Header.tsx'
import { InfoCard } from './InfoCard.tsx';
import { ProjectCard } from './ProjectCard.tsx';
import { UpcomingMeetings } from './UpcomingMeetings.tsx';
import { TaskChecklist } from '../../TaskManagement/components/TaskChecklist.tsx'


export const Homepage = () => {
	const { user } = useAuth()
	const { isLoading, data } = useDashboardQuery()
	return (
		<div>
			<Navbar>Home</Navbar>
			<Container>
				<Header name={user?.name} />
				<div className={'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'}>
					<InfoCard
						title={'Active projects'}
						isLoading={isLoading}
						stat={data?.projects.length}
						Icon={FolderOpen}
						type={'normal'}
					/>
					<InfoCard
						title={'Pending tasks'}
						stat={data?.tasks.length}
						Icon={NotepadText}
						type='warn'
						isLoading={isLoading}
					/>
					<InfoCard
						title={'Upcoming meetings'}
						stat={data?.meetings.length}
						Icon={CalendarClock}
						type={'info'}
						isLoading={isLoading}
					/>
				</div>
				<div className={'flex flex-col gap-1'}>
					<div className={'text-lg font-semibold'}>Active projects</div>
					<div
						className={'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'}
					>
						{isLoading ? (
							Array.from({ length: 3 }).map(() => (
								<ProjectCard isLoading={true} />
							))
						) : data && data?.projects.length ? (
							data.projects.map((p) => (
								<ProjectCard isLoading={isLoading} key={p.id} {...p} />
							))
						) : (<div className={"col-span-3"}>
								<EmptyProjects /></div>
						)}
					</div>
				</div>
				<div className={'grid grid-cols-1 lg:grid-cols-5 gap-4'}>
					<TaskChecklist isLoading={isLoading} tasks={data?.tasks} />
					<div className={'lg:col-span-2 gap-4 flex flex-col'}>
						{data?.meetings && <UpcomingMeetings meetings={data.meetings} />}
						{data?.group_deadlines && (
							<ApproachingDeadlines deadlines={data.group_deadlines} />
						)}
					</div>
				</div>
			</Container>
		</div>
	)
}
