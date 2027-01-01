import { createFileRoute } from '@tanstack/react-router';
import {
  TimetablePage,
  timetableSearchParamsSchema,
} from '../../features/Timetable'


export const Route = createFileRoute('/_authenticated/timetable')({
  validateSearch: timetableSearchParamsSchema,
  component: TimetablePage,
})
