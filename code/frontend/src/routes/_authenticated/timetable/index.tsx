import { createFileRoute } from '@tanstack/react-router'
import {
	timetableSearchParamsSchema,
} from '@/features/Timetable'
import { TimetableContent } from '../../../features/Timetable/components/TimetableContent.tsx'

export const Route = createFileRoute('/_authenticated/timetable/')({
	validateSearch: (search) => timetableSearchParamsSchema.parse(search),
	component: TimetableContent,
})
