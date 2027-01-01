import { z } from 'zod';


export const timetableSearchParamsSchema = z.object({
	date: z.date().catch(new Date()),
	view: z.enum(['day', 'week', 'month']).catch('week'),
})

export const eventSchema = z.object({
	name: z.string().nonempty("Name is required"),
	description: z.string(),
	duration: z.number().min(30).max(180),
	date: z.union([z.iso.datetime(), z.iso.datetime({ precision: -1 })]),
	type: z.enum(['personal', 'college', 'meeting']),
	location: z.string(),
	building_name: z.string(),
	online: z.boolean()
})


export const eventUpdateSchema = z.object({
	name: z.string().nonempty().or(z.undefined()),
	description: z.string().or(z.undefined()),
	duration: z.number().min(30).max(180).or(z.undefined()),
	date: z.iso.datetime(),
	type: z.enum(['personal', 'college', 'meeting']).or(z.undefined()),
	location: z.string().or(z.null()),
	building_name: z.string().or(z.undefined()),
})
