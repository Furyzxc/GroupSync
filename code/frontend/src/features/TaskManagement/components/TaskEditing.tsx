import { Navigate, useParams } from '@tanstack/react-router'
import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from '../../../components/ui/card.tsx'
import { useDashboardQuery } from '../../Homepage'
import { TaskForm } from './TaskForm.tsx'

export const TaskEditing = () => {
	const { data, isLoading } = useDashboardQuery()
	const { id } = useParams({ from: '/_authenticated/tasks/$id' })

	if (!isLoading && !data?.data) return <Navigate to={'/tasks/create'} />

	const task = data?.data.tasks.find((t) => id == t.id)

	return (
		<Card className='w-full max-w-sm'>
			<CardHeader>
				<CardTitle>Edit your task</CardTitle>
				<CardDescription>Edit the task below</CardDescription>
			</CardHeader>
			<TaskForm submit={() => ({})} isLoading={false} projects={data?.data.projects || []} {...task} />
		</Card>
	)
}
