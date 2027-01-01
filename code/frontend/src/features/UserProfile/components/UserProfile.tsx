import { Navigate } from '@tanstack/react-router'
import { Container } from '../../../shared/ui/Container.tsx';
import { useAuth } from '../../../shared/hooks/useAuth.ts';
import { GeneralHeader } from '../../GeneralHeader'
import { useStatsQuery } from '../api/api.ts';
import { Header } from './Header.tsx';
import { UserCard } from './UserCard.tsx';


export const UserProfile = () => {
	const { user, logout } = useAuth()
	const { isLoading, data } = useStatsQuery()

	if (!user) return <Navigate search={{ redirect: '' }} to='/login' />
	if (isLoading || !data) return <div>Loading...</div>

	return (
		<div className={'w-full'}>
			<GeneralHeader>User profile</GeneralHeader>
			<Container>
				<Header {...user} logout={logout} />
				<div className={'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'}>
					<UserCard
						title={'Completed tasks'}
						stats={data.data.completed_tasks}
						description={
							perc(data.data.completion_rate) + ' on time completion'
						}
					/>
					<UserCard
						title={'Attended meetings'}
						stats={data.data.attended_meetings}
						description={perc(data.data.attendance_rate) + ' attendance rate'}
					/>
					<UserCard
						title={'Finished projects'}
						stats={data.data.finished_projects}
						description={data.data.active_projects + ' active this semester'}
					/>
				</div>
			</Container>
		</div>
	)
}

function perc(number: number) {
	return (number * 100).toString() + '%'
}
