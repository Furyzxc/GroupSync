import { z } from 'zod';


export const timetableSearchParamsSchema = z.object({
	date: z.date().catch(new Date()),
	view: z.enum(['day', 'week', 'month']).catch('week'),
})

export const eventSchema = z.object({
	name: z.string().nonempty("Name is required"),
	description: z.string(),
	duration: z.number().min(30).max(180),
	date: z.date(),
	type: z.enum(['personal', 'college', 'meeting']),
	location: z.string(),
	online: z.boolean()
})
