import { useSearch } from '@tanstack/react-router'
import { startOfMonth, startOfWeek } from 'date-fns'
import { Container } from '../../../components/ui/container.tsx'
import { useIsMobile } from '../../../shared/hooks/use-mobile.ts'
import { useGetTimetableQuery } from '../api/api.ts'
import { TimetableHeader } from './TimetableHeader.tsx'
import { TimetableTable } from './TimetableTable.tsx'

export const TimetableContent = () => {
	const params = useSearch({ from: '/_authenticated/timetable' })

	const isMobile = useIsMobile()

	const { date } = params
	const view = isMobile ? 'day' : params.view
	console.log('view', view)
	const { data, isLoading } = useGetTimetableQuery({ date, view })

	if (isLoading)
		return (
			<div className='flex items-center justify-center h-screen'>
				Loading...
			</div>
		)

	const startDate =
		view == 'day'
			? date
			: view == 'week'
				? startOfWeek(date, { weekStartsOn: 1 })
				: startOfMonth(date)

	return (
		<Container>
			<div className={'flex flex-col gap-4'}>
				<TimetableHeader
					startDate={startDate}
					view={view}
					module_code={'COMSCI3'}
				/>
				{data ? (
					<TimetableTable
						startDate={startDate}
						view={view}
						events={data.data}
					/>
				) : (
					''
				)}
			</div>
		</Container>
	)
}
