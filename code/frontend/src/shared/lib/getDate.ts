export const getDate = (date: string | null, time: string | null) => {
	if (time && date) {
		const [hour, minute] = time.split(':')
		const [year, month, day] = date.split('-')
		console.log(`${hour}:${minute}`)
		return new Date(
			Number(year),
			Number(month),
			Number(day),
			Number(hour),
			Number(minute)
		).toString()
	} else if (date) {
		const [year, month, day] = date.split('-')

		return new Date(
			Number(year),
			Number(month),
			Number(day),
			23,
			59,
			59
		).toString()
	}

	return null
}
