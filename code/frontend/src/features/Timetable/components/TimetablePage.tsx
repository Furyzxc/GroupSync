import { Container } from '../../../components/ui/container.tsx'
import { GeneralHeader } from '../../GeneralHeader'
import { useGetTimetableQuery } from '../api/api.ts'
import { TimetableHeader } from './TimetableHeader.tsx'
import { TimetableTable } from './TimetableTable.tsx'

export const TimetablePage = () => {
	const { data, isLoading } = useGetTimetableQuery()

	if (isLoading)
		return (
			<div className='flex items-center justify-center h-screen'>
				Loading...
			</div>
		)
	return (
		<div>
			<GeneralHeader>My Timetable</GeneralHeader>
			<Container>
				<div className={"flex flex-col gap-4"}>
				<TimetableHeader
					start_date={new Date().toString()}
					end_date={new Date().toString()}
					module_code={'COMSCI3'}
				/>
				<TimetableTable events={data?.data || []} />
				</div>
			</Container>
		</div>
	)
}
