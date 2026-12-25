import { createFileRoute } from '@tanstack/react-router'
import { UserProfile } from '../../features/UserProfile'

export const Route = createFileRoute('/_authenticated/profile')({
  component: UserProfile,
})
