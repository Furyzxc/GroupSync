import { createFileRoute } from '@tanstack/react-router'
import { TaskCreation } from '../../../features/TaskManagement'

export const Route = createFileRoute('/_authenticated/tasks/create')({
	component: TaskCreation,
})
