import { useQuery } from '@tanstack/react-query';
import { api } from '@/shared/api/api.ts';
import { QUERY_KEYS } from '@/shared/api/queryKeys.ts'
import { ENDPOINTS } from '@/shared/constants/api.ts'


export type MessageContentType = 'text' | 'pdf' | 'image'

export interface MessageType {
  id: string
  sender_id: string
  sender_name: string
  sender_avatar: string | null
  type: MessageContentType
  content: string
  created_at: string
}

export const useMessagesQuery = (id: string) =>
  useQuery({
    queryFn: async () => {
      const res = await api.get<MessageType[]>(ENDPOINTS.MESSAGES(id))

      return res.data
    },
    queryKey: [QUERY_KEYS.MESSAGES, id],
  })
