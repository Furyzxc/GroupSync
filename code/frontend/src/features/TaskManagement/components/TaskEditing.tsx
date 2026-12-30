import { Navigate, useParams } from '@tanstack/react-router'
import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from '../../../components/ui/card.tsx'
import { useDashboardQuery } from '../../Homepage'
import { TaskForm } from './TaskForm.tsx'
import { useEditTaskMutation } from '../api/api.ts'

export const TaskEditing = () => {
	const { data, isLoading } = useDashboardQuery()
	const { mutate, isPending } = useEditTaskMutation()
	const { taskId } = useParams({ from: '/_authenticated/tasks/$taskId' })

	if (!isLoading && !data?.data) return <Navigate to={'/tasks/create'} />

	const task = data?.data.tasks.find((t) => taskId == t.id)

	return (
		<Card className='w-full max-w-sm'>
			<CardHeader>
				<CardTitle>Edit your task</CardTitle>
				<CardDescription>Edit the task below</CardDescription>
			</CardHeader>
			<TaskForm submit={mutate} isLoading={isPending} mode={"edit"} projects={data?.data.projects || []} {...task} />
		</Card>
	)
}
