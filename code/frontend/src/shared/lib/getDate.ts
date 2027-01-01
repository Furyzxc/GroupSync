import { format } from 'date-fns'

export const getDate = (date: string) => {
		const [year, month, day, hour, minute] = format(date, "y:M:d:H:m").split(':').map(v => Number(v) || undefined);

  if (year && month && day && hour && minute) {
		return new Date(
			year,
			month,
			day,
			hour,
			minute
		)
	}

	return null
}
