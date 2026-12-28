import { useQuery } from '@tanstack/react-query'
import { api } from '../../../shared/api/api.ts'
import { QUERY_KEYS } from '../../../shared/api/queryKeys.ts'
import { ENDPOINTS } from '../../../shared/constants/api.ts'
import type { DashboardType } from '../types/types.ts'

export const useDashboardQuery = () =>
	useQuery({
		queryFn: async () => {
			const res = await api.get<DashboardType>(ENDPOINTS.DASHBOARD)
			return res.data
		},
		queryKey: [QUERY_KEYS.DASHBOARD],
	})
