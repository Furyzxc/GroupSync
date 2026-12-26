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
		<Card className={''}>
			<CardHeader className={'flex justify-between'}>
				<CardTitle className={'font-semibold'}>
					Personal task checklist
				</CardTitle>
				<CardDescription>
					{rem} out of {tasks.length} remaining
				</CardDescription>
			</CardHeader>
			<CardContent className={'flex flex-col gap-5'}>
				{tasks.map((task, i) => (
					<>
						<Task key={task.id} {...task} />
						{i + 1 != tasks.length && <Separator />}
					</>
				))}
			</CardContent>
		</Card>
	)
}
