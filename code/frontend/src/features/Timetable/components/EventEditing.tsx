import { useParams, useSearch } from '@tanstack/react-router'
import { Card, CardHeader, CardTitle } from '../../../components/ui/card.tsx'
import { Container } from '../../../shared/ui/Container.tsx'
import { useGetTimetableQuery } from '../api/api.ts'
import { EventForm } from './EventForm.tsx'
import {EventCard} from "./EventCard.tsx";
import {EditFormAndDisplay} from "./EditFormAndDisplay.tsx";

export const EventEditing = () => {
	const queryParams = useSearch({ from: '/_authenticated/timetable/$eventId' })
	const { isLoading, data } = useGetTimetableQuery(queryParams)
	const { eventId } = useParams({ from: '/_authenticated/timetable/$eventId' })
	if (isLoading) {
		return <div>Loading...</div>
	}

  if (!data) return null

  const event = data.data.find(e => e.id === eventId)

	return (
		<Container>
      <EditFormAndDisplay submit={() => ({})} event={event} isLoading={isLoading} mode={event ? "edit" : "add"} />
		</Container>
	)
}
