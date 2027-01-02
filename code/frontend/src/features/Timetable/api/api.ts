import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSearch } from '@tanstack/react-router'
import { api } from '../../../shared/api/api.ts'
import { QUERY_KEYS } from '../../../shared/api/queryKeys.ts'
import { ENDPOINTS } from '../../../shared/constants/api.ts'

export type ViewType = 'day' | 'week'
  // 'month'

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

// hook that is responsible for creating new event
export const useAddEventMutation = () => {
  const { date, view } = useSearch({ from: '/_authenticated/timetable' })
  const client = useQueryClient()

  return useMutation({
    mutationFn: async (body: AddEventRequestBody) => {
      return api.post<AddEventResponse>(ENDPOINTS.TIMETABLE.CREATE, body)
    },
    // add event to the list of event on success
    onSuccess: ({ data }) => {
      console.log(
        client.getQueryData([QUERY_KEYS.TIMETABLE, date.toString(), view])
      )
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

// hook that is responsible for editing event
export const useEditEventMutation = (eventId: string) => {
  const { date, view } = useSearch({ from: '/_authenticated/timetable' })
  const client = useQueryClient()

  return useMutation({
    mutationFn: async (body: Partial<AddEventRequestBody>) => {
      return api.patch<AddEventResponse>(
        ENDPOINTS.TIMETABLE.EDIT(eventId),
        body
      )
    },
    // edit event in list of events on success
    onSuccess: ({ data }) => {
      client.setQueryData(
        [QUERY_KEYS.TIMETABLE, date.toString(), view],
        (prev: GetTimetableResponse) => ({
          ...prev,
          data: prev.data.map((e) => {
            if (e.id == data.data.id) return data.data
            return e
          }),
        })
      )
    },
  })
}

// hook that is responsible for event deletion
export const useDeleteEventMutation = (eventId: string) => {
  const { date, view } = useSearch({ from: '/_authenticated/timetable' })
  const client = useQueryClient()

  return useMutation({
    mutationFn: async () => {
      return api.delete<AddEventResponse>(ENDPOINTS.TIMETABLE.DELETE(eventId))
    },
    // remove event from list on success
    onSuccess: () => {
      client.setQueryData(
        [QUERY_KEYS.TIMETABLE, date.toString(), view],
        (prev: GetTimetableResponse) => ({
          ...prev,
          data: prev.data.filter((e) => (e.id != eventId)),
        })
      )
    },
  })
}
