import { useMutation, useQuery } from '@tanstack/react-query'
import { api } from '../../../shared/api/api.ts';
import { QUERY_KEYS } from '../../../shared/api/queryKeys.ts';
import { ENDPOINTS } from '../../../shared/constants/api.ts';


interface Stats {
	completed_tasks: number
	completion_rate: number
	attended_meetings: number
	attendance_rate: number
	finished_projects: number
	active_projects: number
}

interface ResponseType {
	data: Stats
	resultCode: number
}

export const useStatsQuery = () => {
	return useQuery({
		queryFn: async () => {
			const res = await api.get<ResponseType>(ENDPOINTS.PROFILE)
			return res.data
		},
		queryKey: [QUERY_KEYS.PROFILE],
	})
}

interface LogoutResponse {
	data: {
		message: string
	}
	resultCode: number
}

export const useLogoutMutation = () => {
	return useMutation({
		mutationFn: async () => {
			const res = await api.post<LogoutResponse>(ENDPOINTS.AUTH.LOGOUT)
			return res.data
		},
	})
}
