import { useParams, useSearch } from '@tanstack/react-router'
import { Container } from '../../../shared/ui/Container.tsx'
import { useGetTimetableQuery } from '../api/api.ts'
import { EditFormAndDisplay } from './EditFormAndDisplay.tsx'

export const EventEditing = () => {
  const queryParams = useSearch({ from: '/_authenticated/timetable/$eventId' })
  const { isLoading, data } = useGetTimetableQuery(queryParams)
  const { eventId } = useParams({ from: '/_authenticated/timetable/$eventId' })
  if (isLoading) {
    return <div>Loading...</div>
  }

  if (!data) return null

  const event = data.data.find((e) => e.id === eventId)

  return (
    <Container>
      <EditFormAndDisplay
        submit={() => ({})}
        event={event}
        isLoading={isLoading}
        mode={event ? 'edit' : 'add'}
      />
    </Container>
  )
}
