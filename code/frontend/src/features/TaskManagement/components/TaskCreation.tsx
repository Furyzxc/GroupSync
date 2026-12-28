import { Card, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card.tsx';
import { useDashboardQuery } from '../../Homepage';
import { TaskForm } from './TaskForm.tsx';


export const TaskCreation = () => {
	const { data } = useDashboardQuery()
	return (
		<Card className='w-full max-w-sm'>
			<CardHeader>
				<CardTitle>Create new task</CardTitle>
				<CardDescription>
					Enter the details below to create new task
				</CardDescription>
			</CardHeader>
			<TaskForm projects={data?.data.projects || []} />
		</Card>
	)
}
