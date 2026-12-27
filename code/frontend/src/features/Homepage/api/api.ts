import { useQuery } from '@tanstack/react-query';
import { api } from '../../../shared/api/api.ts';
import { QUERY_KEYS } from '../../../shared/api/queryKeys.ts';
import { ENDPOINTS } from '../../../shared/constants/api.ts';
import type { DeadlineType, MeetingType, ProjectType, TaskType } from '../types/types.ts';


interface ResponseType {
	data: {
		projects: ProjectType[]
		tasks: TaskType[]
		meetings: MeetingType[]
		project_deadlines: DeadlineType[]
	}
	resultCode: number
}

export const useDashboardQuery = () =>
	useQuery({
		queryFn: async () => {
			const res = await api.get<ResponseType>(ENDPOINTS.DASHBOARD)
			return res.data
		},
		queryKey: [QUERY_KEYS.DASHBOARD],
	})
