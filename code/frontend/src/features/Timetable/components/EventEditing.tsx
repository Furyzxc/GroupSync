import {
  useEditEventMutation,
  type AddEventRequestBody,
  type IEvent,
} from '../api/api.ts'
import { getDirtyFields } from '../lib/getDirtyFields.ts'
import { EventForm } from './EventForm.tsx'

interface Props {
  e: IEvent
  close: () => void
}

export const EventEditing = ({ e, close }: Props) => {
  const { mutate, isPending } = useEditEventMutation(e.id)

  const submit = (updated: AddEventRequestBody) => {
    const event = getDirtyFields(e, updated)
    if (Object.keys(event).length) {
      mutate(event)
    }
    close()
  }

  return <EventForm close={close} e={e} submit={submit} isLoading={isPending} />
}
