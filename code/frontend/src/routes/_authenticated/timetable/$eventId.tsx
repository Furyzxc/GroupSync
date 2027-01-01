import { createFileRoute, lazyRouteComponent } from '@tanstack/react-router'
import { timetableSearchParamsSchema } from '../../../features/Timetable'

export const Route = createFileRoute('/_authenticated/timetable/$eventId')({
	validateSearch: (search) => timetableSearchParamsSchema.parse(search),
	component: lazyRouteComponent(
		() => import('@/features/Timetable/components/EventEditing.tsx'),
		'EventEditing'
	),
})
