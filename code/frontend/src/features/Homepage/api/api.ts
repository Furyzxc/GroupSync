import { useQuery } from '@tanstack/react-query'
import { api } from '../../../shared/api/api.ts'
import { ENDPOINTS } from '../../../shared/constants/api.ts'
import { QUERY_KEYS } from '../../../shared/api/queryKeys.ts'

export type GroupType = {
	group_id: string
	group_name: string
	has_new_messages: boolean
}

interface ResponseType {
	groups: GroupType[]
}

export const useProfileQuery = () =>
	useQuery({
		queryFn: async () => {
			const res = await api.get<ResponseType>(ENDPOINTS.PROFILE)
			return res.data
		},
		queryKey: [QUERY_KEYS.PROFILE],
	})
