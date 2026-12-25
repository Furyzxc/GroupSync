import { createFileRoute, lazyRouteComponent } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/project/$id')({
	component: lazyRouteComponent(
		() => import("@/features/GroupChat/GroupChat.tsx"),
		'GroupChat'
	),
})
