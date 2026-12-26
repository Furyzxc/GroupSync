import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card.tsx';
import { Separator } from '../../../components/ui/separator.tsx';
import type { TaskType } from '../types/types.ts';
import { EmptyTasks } from './EmptyTasks.tsx'
import { Task } from './Task.tsx'


interface Props {
	tasks?: TaskType[]
	isLoading: boolean
}

export const TaskChecklist = ({ tasks, isLoading }: Props) => {
	const rem = tasks?.reduce((acc, cur) => {
		if (!cur.completed) return acc + 1
		return acc
	}, 0)

	return (
		<Card className={'lg:col-span-3'}>
			<CardHeader className={'flex justify-between'}>
				<CardTitle className={'font-semibold'}>
					Personal task checklist
				</CardTitle>
				<CardDescription>
					{tasks?.length ? `${rem} out of ${tasks.length} remaining` : ''}
				</CardDescription>
			</CardHeader>
			<CardContent>
				{isLoading ? (
					Array.from({ length: 5 }).map((_, i) => (
						<div>
							<Task isLoading={true} />
							{i + 1 != 5 && <Separator />}{' '}
						</div>
					))
				) : tasks?.length ? (
					tasks.map((task, i) => (
						<div key={task.id}>
							<Task {...task} isLoading={false} />
							{i + 1 != tasks.length && <Separator />}
						</div>
					))
				) : (
					<EmptyTasks />
				)}
			</CardContent>
		</Card>
	)
}
