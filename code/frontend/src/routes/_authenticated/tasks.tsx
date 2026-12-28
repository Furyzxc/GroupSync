import { createFileRoute } from '@tanstack/react-router';
import { TasksPage } from '../../features/TaskManagement'


export const Route = createFileRoute('/_authenticated/tasks')({
  component: TasksPage,
})
