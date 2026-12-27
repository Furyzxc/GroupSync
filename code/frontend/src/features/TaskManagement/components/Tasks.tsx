import type { TaskType } from '../../Homepage'
import { TaskListCard } from './TaskListCard.tsx'

interface Props {
	tasks: TaskType[]
	isLoading: boolean
}

export const Tasks = ({ tasks, isLoading }: Props) => {
	const rem = tasks?.reduce((acc, cur) => {
		if (!cur.completed) return acc + 1
		return acc
	}, 0)

	const completedTasks = tasks.filter((task) => task.completed)
	const activeTasks = tasks.filter((task) => !task.completed)

	return (
		<div className={'lg:col-span-3 w-full flex flex-col gap-4'}>
			<TaskListCard
				tasks={activeTasks}
				title={'Personal task checklist'}
				isLoading={isLoading}
				description={
					tasks?.length ? `${rem} out of ${tasks.length} remaining` : ''
				}
			/>
			<TaskListCard
				tasks={completedTasks}
				title={'Completed tasks'}
				isLoading={isLoading}
				description={
					completedTasks.length
						? completedTasks.length + ' tasks completed'
						: ''
				}
			/>
		</div>
	)
}
