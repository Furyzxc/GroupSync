import { Container } from '../../../components/ui/container.tsx'
import { Navbar } from '../../Navbar/Navbar.tsx'
import { Header } from './Header.tsx'
import { UserCard } from './UserCard.tsx'
import { useAuth } from '../../../shared/hooks/useAuth.ts'
import { Navigate } from '@tanstack/react-router'

export const UserProfile = () => {
	const { user, logout } = useAuth()

	if (!user) return <Navigate search={{ redirect: '' }} to='/login' />

	const { email, programme, programme_code, attendance_rate, attended_meetings, completed_tasks, completion_rate, finished_projects, groups, name, year } = user
	return (
		<div className={'w-full'}>
			<Navbar>User profile</Navbar>
			<Container>
				<Header email={email} programme={programme} logout={logout} name={name} programme_code={programme_code} year={year} />
				<div className={"grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
					<UserCard title={"Completed tasks"} stats={completed_tasks} description={perc(completion_rate) + " on time completion"}/>
					<UserCard title={"Attended meetings"} stats={attended_meetings} description={perc(attendance_rate) + " attendance rate"}/>
					<UserCard title={"Finished projects"} stats={finished_projects} description={groups.length + " active this semester"}/>
				</div>
			</Container>
		</div>
	)
}

function perc(number: number) {
	return (number * 100).toString() + "%"
}
