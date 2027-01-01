import { add, format, isSameHour } from 'date-fns'
import type { EventType, IEvent } from '../api/api.ts'
import { DAY_END_HOUR, DAY_START_HOUR } from '../constants/consts.ts'

export interface TableEvent extends Omit<IEvent, 'type' | 'name'> {
	type: EventType | 'placeholder'
	name: string | null
}

// [[9-14, {}, 16-20], [12, 23, 12]]
const generatePlaceholders = (startDate: Date, totalDays: number) => {
	const [day, month, year] = format(startDate, 'd:M:y')
		.split(':')
		.map((el) => Number(el))

	return Array.from({ length: DAY_END_HOUR - DAY_START_HOUR + 1 }).map(
		(_, hours): TableEvent[][] =>
			Array.from({ length: totalDays }).map((_, days): TableEvent[] => {
				const date = add(
					new Date(year, month - 1, day, DAY_START_HOUR + hours),
					{
						days,
					}
				)
				return [
					{
						name: null,
						id: date.toString() + "-placeholder",
						type: 'placeholder',
						location: null,
						description: null,
						date: date.toString(),
            online: false,
						duration: 60,
						building_name: null
					},
				]
			})
	)
}

interface GenerateTableEventsParams {
	events: IEvent[]
	totalDays: number
	startDate: Date
}

export const generateTableEvents = ({
	events,
	startDate,
	totalDays,
}: GenerateTableEventsParams) => {
	const placeholders = generatePlaceholders(startDate, totalDays)

	for (let i = 0; i < placeholders.length; i++) {
		for (let j = 0; j < placeholders[i].length; j++) {
			const placeholder = placeholders[i][j][0]

			const tableEvents: IEvent[] = []

			for (const event of events) {
				if (isSameHour(event.date, placeholder.date)) {
					tableEvents.push(event)
				}
			}

			if (tableEvents.length === 0) continue

			placeholders[i][j].pop()
			for (const event of tableEvents) {
				placeholders[i][j].push(event)
			}
		}
	}

	return placeholders
}
