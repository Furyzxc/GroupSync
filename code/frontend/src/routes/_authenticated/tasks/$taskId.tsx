import { createFileRoute } from '@tanstack/react-router';
import { TaskEditing } from '../../../features/TaskManagement'


export const Route = createFileRoute('/_authenticated/tasks/$taskId')({
	component: TaskEditing,
})
