import { useMutation } from '@tanstack/react-query'
import { api } from '../../../shared/api/api.ts'
import { ENDPOINTS } from '../../../shared/constants/api.ts'

interface LogoutResponse {
	data: {
		message: string
	}
	resultCode: number
}

export const useLogoutMutation = () =>
	useMutation({
		mutationFn: async () => {
			const res = await api.post<LogoutResponse>(ENDPOINTS.LOGOUT)
			return res.data
		},
	})
