import { Card, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card.tsx';
import { useDashboardQuery } from '../../Homepage';
import { TaskForm } from './TaskForm.tsx';
import { useCreateTaskMutation } from '../api/api.ts'


export const TaskCreation = () => {
	const { data } = useDashboardQuery()
	const { mutate, isPending } = useCreateTaskMutation()

	return (
		<Card className='w-full max-w-sm'>
			<CardHeader>
				<CardTitle>Create new task</CardTitle>
				<CardDescription>
					Enter the details below to create new task
				</CardDescription>
			</CardHeader>
			<TaskForm isLoading={isPending} mode={"create"} submit={mutate} projects={data?.data.projects || []} />
		</Card>
	)
}
