import { useQuery } from '@tanstack/react-query'
import { api } from '../../../shared/api/api.ts'
import { ENDPOINTS } from '../../../shared/constants/api.ts'
import { QUERY_KEYS } from '../../../shared/api/queryKeys.ts'

export type EventType = {
	startTime: string
	endTime: string
	id: string
	name: string
	type: "college" | "personal" | "meeting"
	description: string | null
	location: string | null
}

interface ResponseType {
	data: EventType[]
	resultCode: number
}

export const useGetTimetableQuery = () =>
	useQuery({
		queryFn: async () => {
			const res = await api.get<ResponseType>(ENDPOINTS.TIMETABLE.GET)
			return res.data
		},
		queryKey: [QUERY_KEYS.TIMETABLE],
		retry: false,
		structuralSharing: false
	})
