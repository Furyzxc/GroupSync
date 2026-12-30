import { z } from 'zod';


export const timetableSearchParamsSchema = z.object({
	date: z.date().catch(new Date()),
	view: z.enum(['day', 'week', 'month']).catch('week'),
})

export const eventSchema = z.object({
	name: z.string().nonempty(),
	description: z.string().or(z.null()),
	duration: z.number().min(30).max(180),
	date: z.iso.date(),
	time: z.iso.time(),
	type: z.enum(['personal', 'college', 'meeting']),
	location: z.string().or(z.null()),
	building_name: z.string().or(z.null()),
})
