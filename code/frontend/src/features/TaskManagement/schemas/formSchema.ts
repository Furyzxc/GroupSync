import { z } from 'zod'

export const formSchema = z.object({
	name: z.string().max(255),
	description: z.string().max(400).or(z.null()),
	project_id: z.string().or(z.null()),
	difficulty: z.number().min(1).max(10).or(z.null()),
	members: z.array(z.object({
		id: z.string(),
		name: z.string()
	})).or(z.null()),
	date: z.iso.date().or(z.null()),
	time: z.iso.time().or(z.null()),
});
