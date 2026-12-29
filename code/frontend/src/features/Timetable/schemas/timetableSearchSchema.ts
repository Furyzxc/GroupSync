import { z } from 'zod'


export const timetableSearchSchema = z.object({
	date: z.date().catch(new Date()),
	view: z.enum(["day", "week", "month"]).catch("week"),
})
