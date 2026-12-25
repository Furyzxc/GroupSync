import { createFileRoute } from '@tanstack/react-router'
import { Homepage } from '../../features/Homepage/Homepage.tsx';


export const Route = createFileRoute('/_authenticated/')({
	component: Homepage,
})
