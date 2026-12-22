import {useQuery} from "@tanstack/react-query";
import {api} from "@/shared/api/api.ts";
import {ENDPOINTS} from "@/shared/constants/api.ts";
import {QUERY_KEYS} from "@/shared/api/queryKeys.ts";


export interface ProjectType {
  project_id: string,
  project_name: string,
  project_photo: string | null, // string | null
  has_new_messages: boolean,
  last_message: string | null,
  last_message_created_at: string | null
}


export const useProjectsQuery = () => useQuery({
  queryFn: async () => {
    const res = await api.get<ProjectType[]>(ENDPOINTS.PROJECTS)
    return res.data
  },
  queryKey: [QUERY_KEYS.PROJECTS],

})
