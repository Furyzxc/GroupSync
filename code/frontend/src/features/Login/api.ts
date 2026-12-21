import {useMutation} from '@tanstack/react-query'
import {ENDPOINTS} from "@/shared/constants/api.ts";
import {api} from "@/shared/api/api.ts";

interface LoginRequestBody {
    email: string
    password: string
}

interface LoginResponse {
    access: string
    refresh: string
}

export const useLoginMutation = () => useMutation({
    mutationFn: (body: LoginRequestBody) => {
        return api.post<LoginResponse>(ENDPOINTS.LOGIN, body)
    },
})
