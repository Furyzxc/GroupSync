import { createFileRoute } from '@tanstack/react-router'
import { GroupChat } from '../../../features/GroupChat'

export const Route = createFileRoute('/_authenticated/projects/$projectId')({
  component: GroupChat,
})
