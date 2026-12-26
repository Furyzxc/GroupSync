import { CalendarDays } from 'lucide-react';
import {
	Card,
	CardAction,
	CardContent,
	CardHeader,
	CardTitle,
} from '../../../components/ui/card.tsx'
import type { MeetingType } from '../types/types.ts'
import { Meeting } from './Meeting.tsx'

interface Props {
	meetings: MeetingType[]
}

export const UpcomingMeetings = ({meetings}: Props) => {
	return (
		<Card className=" w-full">
			<CardHeader>
				<CardTitle className={"font-semibold"}>Upcoming meetings</CardTitle>
				<CardAction>
					<CalendarDays className={"text-slate-500 scale-80"}/>
				</CardAction>
			</CardHeader>
			<CardContent className={"gap-2 flex flex-col"}>
				{meetings.map(meeting => (<Meeting key={meeting.id} {...meeting} />))}
			</CardContent>
		</Card>
	)
}
