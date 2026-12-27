import { createFileRoute } from '@tanstack/react-router'
import { ProjectCreation } from '../../../features/Projects/components/ProjectCreation.tsx'

export const Route = createFileRoute('/_authenticated/projects/create')({
  component: ProjectCreation,
})
