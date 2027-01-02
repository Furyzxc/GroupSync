import { useMutation, useQuery } from '@tanstack/react-query'
import { api } from '../../../shared/api/api.ts'
import { QUERY_KEYS } from '../../../shared/api/queryKeys.ts'
import { ENDPOINTS } from '../../../shared/constants/api.ts'

export type ViewType = 'day' | 'week' | 'month'

export type EventType = 'college' | 'personal' | 'meeting'

export interface IEvent {
  date: string
  duration: number
  id: string
  name: string
  type: EventType
  description: string | null
  location: string | null
  online: boolean
}

interface ResponseType {
  data: IEvent[]
  resultCode: number
}

interface QueryParams {
  date: Date
  view: ViewType
}

export const useGetTimetableQuery = (params: QueryParams) => {
  return useQuery({
    queryFn: async () => {
      const res = await api.get<ResponseType>(ENDPOINTS.TIMETABLE.GET, {
        params,
      })
      return res.data
    },
    queryKey: [QUERY_KEYS.TIMETABLE, params],
    retry: false,
    structuralSharing: false,
  })
}

export interface AddEventRequestBody {
  date: Date
  duration: number
  type: 'college' | 'personal' | 'meeting'
  description: string | null
  online: boolean
  location: string | null
}

interface AddEventResponse {
  data: IEvent
  resultCode: number
}

export const useAddEventMutation = () => {
  return useMutation({
    mutationFn: async (body: AddEventRequestBody) => {
      return api.post<AddEventResponse>(ENDPOINTS.TIMETABLE.CREATE, body)
    },
  })
}

export const useEditEventMutation = (eventId: string) => {
  return useMutation({
    mutationFn: async (body: Partial<AddEventRequestBody>) => {
      return api.patch<AddEventResponse>(ENDPOINTS.TIMETABLE.EDIT(eventId), body)
    },
  })
}

export const useDeleteEventMutation = (eventId: string) => {
  return useMutation({
    mutationFn: async () => {
      return api.delete<AddEventResponse>(ENDPOINTS.TIMETABLE.DELETE(eventId))
    },
  })
}

