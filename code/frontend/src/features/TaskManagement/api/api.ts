import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '../../../shared/api/api.ts'
import { QUERY_KEYS } from '../../../shared/api/queryKeys.ts'
import { ENDPOINTS } from '../../../shared/constants/api.ts'
import type { DashboardType, MemberType, TaskType } from '../../Homepage'

export interface CreateTaskRequestData {
	name: string
	description: string | null
	deadline: string | null
	project_id: string | null
	members: MemberType[] | null
	difficulty: number | null
}

interface ResponseType {
	data: TaskType
	result: number
}

export const useCreateTaskMutation = () => {
	const client = useQueryClient()
	return useMutation({
		mutationFn: async (body: CreateTaskRequestData) => {
			const res = await api.post<ResponseType>(ENDPOINTS.TASKS.CREATE, body)
			return res.data
		},
		onSuccess: async (data) => {
			client.setQueryData([QUERY_KEYS.DASHBOARD], (oldData: DashboardType) => {
				console.log({
					...oldData,
					data: { ...oldData.data, tasks: [...oldData.data.tasks, data] },
				})
				return {
					...oldData,
					data: { ...oldData.data, tasks: [...oldData.data.tasks, data.data] },
				}
			})
		},
	})
}
