import { GeneralHeader } from '../../GeneralHeader'
import { Tasks } from './Tasks.tsx'
import { Outlet } from '@tanstack/react-router'
import { Container } from '../../../components/ui/container.tsx'
import { useDashboardQuery } from '../../Homepage'

export const TasksPage = () => {
	const { data, isLoading } = useDashboardQuery()

	if (isLoading) return  <div className='flex items-center justify-center h-screen'>Loading...</div>

	return <div>
		<GeneralHeader>Task Management</GeneralHeader>
		<Container>
			<div className={"flex lg:flex-row flex-col justify-between gap-4"}>
			<Outlet/>
			<Tasks tasks={data?.data.tasks || []} isLoading={isLoading}/>
			</div>
		</Container>
	</div>
}
