import {useMutation, useQueryClient} from '@tanstack/react-query'
import {ENDPOINTS} from "@/shared/constants/api.ts";
import {api} from "@/shared/api/api.ts";
import {QUERY_KEYS} from "@/shared/api/queryKeys.ts";

interface LoginRequestBody {
  email: string
  password: string
}

interface LoginResponse {
  data: {
    id: number
    email: string
  }
  resultCode: number
}

export const useLoginMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (body: LoginRequestBody) => {
      const res = await api.post<LoginResponse>(ENDPOINTS.LOGIN, body)
      return res.data
    },
    onSuccess: async (data) => {
      if (data.resultCode === 0) await queryClient.invalidateQueries({queryKey: [QUERY_KEYS.AUTH_ME], refetchType: "all"})
    }
  })
}
