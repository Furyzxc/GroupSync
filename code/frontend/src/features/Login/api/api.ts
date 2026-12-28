import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { api } from '@/shared/api/api.ts'
import { QUERY_KEYS } from '@/shared/api/queryKeys.ts'
import { ENDPOINTS } from '@/shared/constants/api.ts'

export interface UserData {
	id: string
	name: string
	email: string
	programme: string
	programme_code: string
	year: number
}

interface AuthMeResponse {
	data: UserData
	resultCode: number
}

export const useAuthMeQuery = () =>
	useQuery({
		queryFn: async () => {
			const res = await api.get<AuthMeResponse>(ENDPOINTS.AUTH.ME)
			return res.data
		},
		queryKey: [QUERY_KEYS.AUTH_ME],
		retry: false,
		structuralSharing: false
	})

interface LoginRequestBody {
	email: string
	password: string
}

interface LoginResponse {
	data: UserData
	resultCode: number
}

export const useLoginMutation = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: async (body: LoginRequestBody) => {
			const res = await api.post<LoginResponse>(ENDPOINTS.AUTH.LOGIN, body)

			return res.data
		},
		onSuccess: async (data) => {
			if (data.resultCode === 0)
				await queryClient.invalidateQueries({
					queryKey: [QUERY_KEYS.AUTH_ME],
					refetchType: 'all',
				})
		},
		onError: async (error) => {
			if (axios.isAxiosError(error)) {
				const { status, response } = error
				if (
					status == 400 &&
					response &&
					response.data &&
					response.data.resultCode === 1
				) {
					throw new Error(response.data.data.message)
				}
			}
			throw new Error('Some error has occurred.')
		},
	})
}
