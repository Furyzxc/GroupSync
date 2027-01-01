import { add, eachDayOfInterval, format } from 'date-fns';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../components/ui/table.tsx';
import type { IEvent, ViewType } from '../api/api.ts'
import { useTimeTable } from '../hooks/useTimetable.ts';
import { EventCell } from './EventCell.tsx';


interface Props {
	startDate: Date
	events: IEvent[]
	view: ViewType
}

export const TimetableTable = ({ events, startDate, view }: Props) => {
	const { totalDays, tableEvents } = useTimeTable({ startDate, events, view })

	return (
		<Table className={'bg-white rounded-xl table-fixed'}>
			<TableHeader className={'bg-slate-50'}>
				<TableRow>
					<TableHead
						className={'text-xs font-medium text-slate-500 w-22 text-center'}
					>
						Time
					</TableHead>
					{eachDayOfInterval({ start: startDate, end: add(startDate, {days: totalDays - 1}) }).map((day) => (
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
					<TableRow key={"table-row" + Math.random()} className='h-19'>
						<TableCell className={'text-slate-500 text-center'}>
							{format(day[0][0].date, 'HH:00')}
						</TableCell>
						{day.map((e) => (
							<TableCell key={"table-cell-" + Math.random()}>
								{e.map((v) => (
									<EventCell key={v.id} {...v} />
								))}
							</TableCell>
						))}
					</TableRow>
				))}
			</TableBody>
		</Table>
	)
}
