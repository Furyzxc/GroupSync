import { useAddEventMutation, type AddEventRequestBody } from '../api/api.ts'
import type { TableEvent } from '../lib/utilis.ts'
import { EventForm } from './EventForm.tsx'
import { emptyStringsToNull } from '../lib/emptyStringsToNull.ts'

interface Props {
  e: Partial<TableEvent>
  close: () => void
}

export const EventCreation = ({ e, close }: Props) => {
  const { mutate, isPending } = useAddEventMutation()

  const submit = (e: AddEventRequestBody) => {
    const event = emptyStringsToNull(e)
    mutate(event)
    close()
  }

  return <EventForm e={e} submit={submit} isLoading={isPending} close={close} />
}
