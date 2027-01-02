import { getDaysInMonth } from 'date-fns'
import type { IEvent, ViewType } from '../api/api.ts'
import { generateTableEvents } from '../lib/utilis.ts'

interface Parameters {
  startDate: Date
  view: ViewType
  events: IEvent[]
}

export const useTimeTable = ({ startDate, view, events }: Parameters) => {
  const totalDays =
    view == 'day' ? 1 : view == 'week' ? 5 : getDaysInMonth(startDate)

  const tableEvents = generateTableEvents({ events, totalDays, startDate })

  return { totalDays, tableEvents }
}
