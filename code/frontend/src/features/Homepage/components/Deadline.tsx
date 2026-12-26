import { differenceInCalendarDays, format } from 'date-fns';
import { Badge } from '../../../components/ui/badge.tsx'
import type { DeadlineType } from '../types/types.ts'


export const Deadline = (d: DeadlineType) => {
	const diff = differenceInCalendarDays(d.time, new Date())
	console.log(diff)
	return <div className={"flex flex-row justify-between items-center"}>
		<div>{d.name}</div>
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
					: diff <= 2 ? `${diff} days left` :  format(d.time, 'dd MMM')}
		</Badge>
	</div>
}
