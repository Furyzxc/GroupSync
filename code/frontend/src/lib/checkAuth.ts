import {api} from "@/shared/api/api.ts";
import {ENDPOINTS} from "@/shared/constants/api.ts";

interface AuthMeResponse {
  data: {
    id: number
    email: string
  }
  resultCode: number
}

export const checkAuth = async () => {
  const res = await api.get<AuthMeResponse>(ENDPOINTS.ME)
  const data = res.data

  return data.resultCode === 0;
}
