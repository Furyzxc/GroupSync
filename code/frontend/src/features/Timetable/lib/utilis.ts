import { add, format } from 'date-fns';
import type { EventType } from '../api/api.ts';
import { DAY_END_HOUR, DAY_START_HOUR } from '../constants/consts.ts'


export interface TableEvent extends Omit<EventType, 'type' | 'name'> {
	type: 'meeting' | 'personal' | 'college' | null
	name: string | null
}

const generatePlaceholderEvents = (firstDate: string, totalDays: number) => {
	const [day, month, year] = format(firstDate, 'd:M:y').split(':').map((el) => Number(el))

	return Array.from({ length: DAY_END_HOUR - DAY_START_HOUR + 1 }).map(
		(_, hours): TableEvent[] =>
			Array.from({ length: totalDays }).map((_, days): TableEvent => {
				const startTime = add(new Date(year, month-1, day, DAY_START_HOUR + hours), {
					days,
				}).toString()

				const endTime = add(new Date(year, month-1, day, DAY_START_HOUR + hours + 1), {
					days,
				}).toString()
				return {
					name: null,
					id: startTime,
					type: null,
					description: null,
					startTime,
					endTime,
				}
			})
	)
}

export const generateTableEvents = (events: EventType[], totalDays: number) => {
	const firstEvent = events[0]

	const placeholders = generatePlaceholderEvents(firstEvent.startTime, totalDays)
	console.log(placeholders)
	for (let i = 0; i < placeholders.length; i++) {
		for (let j = 0; j < placeholders[i].length; j++) {
			const placeholder = placeholders[i][j]

			const event = events.find(e => format(e.startTime, "H:d:M:y").toString() === format(placeholder.startTime, "H:d:M:y"))

			if (event) {
				placeholders[i][j] = event
			}
		}
	}

	return placeholders
}
