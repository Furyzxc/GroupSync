import {api} from "@/shared/api/api.ts";
import {ENDPOINTS} from "@/shared/constants/api.ts";
import {useQuery} from "@tanstack/react-query";
import {QUERY_KEYS} from "@/shared/api/queryKeys.ts";

interface AuthMeResponse {
  data: {
    id: number
    email: string
  }
  resultCode: number
}


export const useAuthMeQuery = () => useQuery({
  queryFn: async () => {
    const res = await api.get<AuthMeResponse>(ENDPOINTS.ME)
    return res.data
  },
  queryKey: [QUERY_KEYS.AUTH_ME],

})
