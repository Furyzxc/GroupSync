import { Link } from '@tanstack/react-router'
import { Button } from '../../../components/ui/button.tsx'
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from '../../../components/ui/card.tsx'
import { Separator } from '../../../components/ui/separator.tsx'
import { EmptyTasks } from './EmptyTasks.tsx'
import { Task } from './Task.tsx'
import type { TaskType } from '../../Homepage'

interface Props {
	tasks: TaskType[]
	title: string
	isLoading: boolean
	description: string

}

export const TaskListCard = ({tasks, title, isLoading, description}: Props) => {
	return (
		<Card>
			<CardHeader className={'flex justify-between'}>
				<CardTitle className={'font-semibold'}>
					{title}
				</CardTitle>
				<CardDescription>
					{description}
				</CardDescription>
			</CardHeader>
			{isLoading ? (
				<div className='flex items-center justify-center h-full'>
					Loading...
				</div>
			) : tasks?.length ? (
				<>
					<CardContent>
						{tasks.map((task, i) => (
							<div key={task.id}>
								<Task {...task} />
								{i + 1 != tasks.length && <Separator />}
							</div>
						))}
					</CardContent>
					<CardFooter>
						<Button nativeButton={false} render={<Link to={'/tasks/create'} />}>Create task</Button>
					</CardFooter>
				</>
			) : isLoading ? (
				''
			) : (
				<EmptyTasks />
			)}
		</Card>
	)
}
