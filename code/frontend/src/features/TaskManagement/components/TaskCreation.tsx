import { Container } from '@/components/ui/container.tsx'
import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from '../../../components/ui/card.tsx'
import { useDashboardQuery } from '../../Homepage'
import { Tasks } from './Tasks.tsx'
import { TaskForm } from './TaskForm.tsx'

export const TaskCreation = () => {
	const { data, isLoading } = useDashboardQuery()
	return (
		<Container>
			<div className='flex lg:flex-row flex-col justify-between gap-4'>
				<Card className='w-full max-w-sm'>
					<CardHeader>
						<CardTitle>Create new task</CardTitle>
						<CardDescription>
							Enter the details below to create new task
						</CardDescription>
					</CardHeader>
					<TaskForm projects={data?.data.projects || []} />
				</Card>
				<Tasks isLoading={isLoading} tasks={data?.data.tasks || []}/>
			</div>
		</Container>
	)
}
