import { generateTableEvents } from '../lib/utilis.ts'
import type { EventType } from '../api/api.ts'
import { differenceInCalendarDays } from 'date-fns'

export const useTimeTable = (events: EventType[]) => {
	const firstDate = events[0].startTime
	const lastDate = events[events.length - 1].endTime
	const totalDays = differenceInCalendarDays(lastDate, firstDate) + 1
	const tableEvents = generateTableEvents(events, totalDays)

	return { firstDate, lastDate, tableEvents }
}
