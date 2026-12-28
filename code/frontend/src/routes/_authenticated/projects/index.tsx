import { createFileRoute } from '@tanstack/react-router'
import { ProjectsPage } from '../../../features/Projects'

export const Route = createFileRoute('/_authenticated/projects/')({
  component: ProjectsPage,
})
