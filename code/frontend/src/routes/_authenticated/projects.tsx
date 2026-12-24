import { createFileRoute, lazyRouteComponent } from '@tanstack/react-router'


export const Route = createFileRoute('/_authenticated/projects')({
	component: lazyRouteComponent(
		() => import('@/features/GroupChat/ChatPlaceholder.tsx'),
		'ChatPlaceholder'
	),
})
