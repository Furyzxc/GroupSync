import { useSearch } from '@tanstack/react-router'
import { startOfMonth, startOfWeek } from 'date-fns';
import { useState } from 'react';
import { Container } from '../../../shared/ui/Container.tsx';
import { useIsMobile } from '../../../shared/hooks/use-mobile.ts';
import { useAuth } from '../../../shared/hooks/useAuth.ts';
import { useGetTimetableQuery } from '../api/api.ts';
import { TimetableHeader } from './TimetableHeader.tsx';
import { TimetableTable } from './TimetableTable.tsx';


export const TimetableContent = () => {
	const params = useSearch({ from: '/_authenticated/timetable' })
	const { user } = useAuth()
	const isMobile = useIsMobile()

	const [date, setDate] = useState(params.date)

	const [view, setView] = useState(isMobile ? 'day' : params.view)

	const { data, isLoading } = useGetTimetableQuery({ date, view })
  console.log(isMobile, view,  isMobile ? "day" : params.view)
	if (!user) return null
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
					setDate={setDate}
					startDate={startDate}
					setView={setView}
					view={view}
					module_code={user.programme_code}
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
