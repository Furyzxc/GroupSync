import { createFileRoute, lazyRouteComponent } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/projects/$id')({
	component: lazyRouteComponent(
		() => import("../../../features/GroupChat"),
		'GroupChat'
	),
})
