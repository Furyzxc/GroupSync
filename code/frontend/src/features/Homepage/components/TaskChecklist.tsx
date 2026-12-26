import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '../../../components/ui/card.tsx'
import { Separator } from '../../../components/ui/separator.tsx'
import type { TaskType } from '../types/types.ts'
import { Task } from './Task.tsx'

interface Props {
	tasks: TaskType[]
}
export const TaskChecklist = ({ tasks }: Props) => {
	const rem = tasks.reduce((acc, cur) => {
		if (!cur.completed) return acc + 1
		return acc
	}, 0)

	return (
		<Card className={'col-span-3'}>
			<CardHeader className={'flex justify-between'}>
				<CardTitle className={'font-semibold'}>
					Personal task checklist
				</CardTitle>
				<CardDescription>
					{rem} out of {tasks.length} remaining
				</CardDescription>
			</CardHeader>
			<CardContent>
				{tasks.map((task, i) => (
					<div key={task.id}>
						<Task {...task} />
						{i + 1 != tasks.length && <Separator />}
					</div>
				))}
			</CardContent>
		</Card>
	)
}
