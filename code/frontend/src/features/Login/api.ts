import {useMutation} from '@tanstack/react-query'
import {ENDPOINTS} from "@/shared/constants/api.ts";
import axios from "axios";
interface LoginRequestBody {
    email: string
    password: string
}

interface LoginResponse {
    access: string
    refresh: string
}

export const useLoginMutation = () => useMutation({
    mutationFn: (body: LoginRequestBody): Promise<LoginResponse> => {
        return axios.post(ENDPOINTS.LOGIN, body)
            .then(({data}) => {

                return data
            })
            .catch(error => console.log(error));
    },
})