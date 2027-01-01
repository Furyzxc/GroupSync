import { useAddEventMutation, type AddEventRequestBody } from '../api/api.ts'
import type { TableEvent } from '../lib/utilis.ts'
import { EventForm } from './EventForm.tsx'
import { emptyStringsToNull } from '../lib/emptyStringsToNull.ts'

interface Props {
  e: Partial<TableEvent>
}

export const EventCreation = ({ e }: Props) => {
  const { mutate, isPending } = useAddEventMutation()

  const submit = (e: AddEventRequestBody) => {
    const event = emptyStringsToNull(e)
    mutate(event)
  }

  return <EventForm e={e} submit={submit} isLoading={isPending} />
}
