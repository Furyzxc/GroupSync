import { createFileRoute } from '@tanstack/react-router';
import { TimetablePage, timetableSearchSchema } from '../../features/Timetable'


export const Route = createFileRoute('/_authenticated/timetable')({
	validateSearch: (search) => timetableSearchSchema.parse(search),
	component: TimetablePage,
})
