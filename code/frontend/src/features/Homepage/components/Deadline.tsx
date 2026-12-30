import { differenceInCalendarDays, format } from 'date-fns';
import { Badge } from '../../../components/ui/badge.tsx'
import type { DeadlineType } from '../types/types.ts'
import { DIFFICULTIES } from '../../TaskManagement'
import { Link } from '@tanstack/react-router'


export const Deadline = (d: DeadlineType) => {
	const diff = differenceInCalendarDays(d.deadline, new Date())

	return <div className={"flex flex-row justify-between items-center"}>

		<Link to={`/projects/$projectId/tasks/$taskId`} params={{projectId: d.project_id, taskId: d.id}}>{d.name}</Link>
		<div className={"flex flex-row gap-1"}>
			<Badge>
      {DIFFICULTIES[d.task_difficulty - 1]}
			</Badge>
		<Badge
			className={"font-semibold"}
			variant={
					diff <= 2
						? 'destructive'
						: diff < 7
							? 'warn'
							: undefined
			}
		>
			{
				diff == 0
					? 'Today'
					: diff <= 2 && diff > 0 ? `${diff} days left` :  format(d.deadline, 'dd MMM')}
		</Badge>
		</div>
	</div>
}
