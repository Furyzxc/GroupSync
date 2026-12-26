import { Container } from '../../../components/ui/container.tsx'
import { Navbar } from '../../Navbar/Navbar.tsx'
import { Header } from './Header.tsx'
import { UserCard } from './UserCard.tsx'
import { useAuth } from '../../../shared/hooks/useAuth.ts'
import { Navigate } from '@tanstack/react-router'
import {useStatsQuery} from "../api/api.ts";

export const UserProfile = () => {
	const { user, logout } = useAuth()
	const { isLoading, data } = useStatsQuery()

	if (!user) return <Navigate search={{ redirect: '' }} to='/login' />
	if (isLoading || !data) return <div>Loading...</div>
	const { email, programme, programme_code, name, year } = user

	return (
		<div className={'w-full'}>
			<Navbar>User profile</Navbar>
			<Container>
				<Header email={email} programme={programme} logout={logout} name={name} programme_code={programme_code} year={year} />
				<div className={"grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
					<UserCard title={"Completed tasks"} stats={data.data.completed_tasks} description={perc(data.data.completion_rate) + " on time completion"}/>
					<UserCard title={"Attended meetings"} stats={data.data.attended_meetings} description={perc(data.data.attendance_rate) + " attendance rate"}/>
					<UserCard title={"Finished projects"} stats={data.data.finished_projects} description={data.data.active_projects + " active this semester"}/>
				</div>
			</Container>
		</div>
	)
}

function perc(number: number) {
	return (number * 100).toString() + "%"
}
