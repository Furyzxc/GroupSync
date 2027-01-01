import { createFileRoute } from '@tanstack/react-router'
import { TimetablePage } from '../../features/Timetable'

export const Route = createFileRoute('/_authenticated/timetable')({
  component: TimetablePage,
})
