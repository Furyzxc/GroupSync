import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSearch } from '@tanstack/react-router';
import { api } from '../../../shared/api/api.ts';
import { QUERY_KEYS } from '../../../shared/api/queryKeys.ts';
import { ENDPOINTS } from '../../../shared/constants/api.ts';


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

interface GetTimetableResponse {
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
      const res = await api.get<GetTimetableResponse>(ENDPOINTS.TIMETABLE.GET, {
        params,
      })
      return res.data
    },
    queryKey: [QUERY_KEYS.TIMETABLE, params.date.toString(), params.view],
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
  const { date, view } = useSearch({ from: '/_authenticated/timetable' })
  const client = useQueryClient()
  return useMutation({
    mutationFn: async (body: AddEventRequestBody) => {
      return api.post<AddEventResponse>(ENDPOINTS.TIMETABLE.CREATE, body)
    },
    onSuccess: ({data}) => {
      console.log(client.getQueryData([QUERY_KEYS.TIMETABLE, date.toString(), view]))
      client.setQueryData(
        [QUERY_KEYS.TIMETABLE, date.toString(), view],
        (prev: GetTimetableResponse) => ({
          ...prev,
          data: [...prev.data, data.data],
        })
      )
    },
  })
}

export const useEditEventMutation = (eventId: string) => {
  return useMutation({
    mutationFn: async (body: Partial<AddEventRequestBody>) => {
      return api.patch<AddEventResponse>(
        ENDPOINTS.TIMETABLE.EDIT(eventId),
        body
      )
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
