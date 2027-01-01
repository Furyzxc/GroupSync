import { createFileRoute, lazyRouteComponent } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/timetable/create')({
	component: lazyRouteComponent(
		() => import('@/features/Timetable/components/EventCreation.tsx'),
		'EventCreation'
	),
})
