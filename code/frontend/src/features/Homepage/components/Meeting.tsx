import { differenceInCalendarDays, format } from 'date-fns'
import { Badge } from '../../../components/ui/badge.tsx'
import {
	Card,
	CardContent,
	CardDescription,
	CardTitle,
} from '../../../components/ui/card.tsx'
import type { MeetingType } from '../types/types.ts'

export const Meeting = (m: MeetingType) => {
	const diff = differenceInCalendarDays(m.time, new Date())
	return (
		<Card className={'flex flex-row justify-between bg-slate-50 items-center'}>
			<CardContent>
				<CardTitle>{m.name}</CardTitle>
				<CardDescription>
					{m.location} • {m.project_name}
				</CardDescription>
			</CardContent>
			<Badge variant={diff ? "ghost" : undefined} className={"font-semibold"}>
				{diff == 0 ? 'Today, ' + format(m.time, 'p') : format(m.time, 'E, p')}
			</Badge>
		</Card>
	)
}
