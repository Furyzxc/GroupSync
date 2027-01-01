import { Card, CardHeader, CardTitle } from '../../../components/ui/card.tsx'
import { EventForm } from './EventForm.tsx';
import type { IEvent } from '../api/api.ts'
import { EventCard } from './EventCard.tsx'


interface Props {
	mode: "add" | "edit"
	isLoading: boolean
	submit: () => void
	event?: IEvent
}

// shows form and displays the result on the card
export const EditFormAndDisplay = ({mode, isLoading, submit, event}: Props) => {
	return <div className={'grid grid-cols-3'}>
		<Card className='w-full max-w-sm'>
			<CardHeader>
				<CardTitle>{mode == "add" ? "Add new event" : "Edit your event"}</CardTitle>
			</CardHeader>
			<EventForm submit={submit} isLoading={isLoading} e={event} />

		</Card>
		{event ? <EventCard {...event} /> : null}
	</div>
}
