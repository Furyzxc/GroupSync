import {
  useEditEventMutation,
  type AddEventRequestBody,
  type IEvent,
} from '../api/api.ts'
import { getDirtyFields } from '../lib/getDirtyFields.ts'
import { EventForm } from './EventForm.tsx'

interface Props {
  e: IEvent
}

export const EventEditing = ({ e }: Props) => {
  const { mutate, isPending } = useEditEventMutation(e.id)

  const submit = (updated: AddEventRequestBody) => {
    const event = getDirtyFields(e, updated)
    if (Object.keys(event).length) {
      mutate(event)
    }
  }

  return <EventForm e={e} submit={submit} isLoading={isPending} />
}
