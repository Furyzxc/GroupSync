import {
	eachDayOfInterval,
	format,
} from 'date-fns'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '../../../components/ui/table.tsx'
import type { EventType } from '../api/api.ts'
import { useTimeTable } from '../hooks/usesTimetable.ts'
import { Event } from './Event.tsx'

interface Props {
	events: EventType[]
}

export const TimetableTable = ({ events }: Props) => {

	const {firstDate, lastDate, tableEvents} = useTimeTable(events)

	return (
		<Table className={'bg-white rounded-xl'}>
			<TableHeader className={'bg-slate-50'}>
				<TableRow>
					<TableHead className={'text-xs font-medium text-slate-500 w-22'}>
						Time
					</TableHead>
					{eachDayOfInterval({ start: firstDate, end: lastDate }).map((day) => (
						<TableHead
							className={'text-center font-medium text-sm'}
							key={day.toString()}
						>
							{format(day, 'E dd')}
						</TableHead>
					))}
				</TableRow>
			</TableHeader>
			<TableBody>
				{tableEvents.map((day) => (
					<TableRow className="h-19">
						<TableCell className={"text-slate-500"}>{format(day[0].startTime, "HH:00")}</TableCell>
						{day.map((e) => (
							<TableCell>
							<Event {...e}/>
							</TableCell>
						))}
					</TableRow>
				))}
			</TableBody>
		</Table>
	)
}
