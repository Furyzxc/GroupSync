import { Clock } from 'lucide-react';
import {
	Card,
	CardAction,
	CardContent,
	CardHeader,
	CardTitle,
} from '../../../components/ui/card.tsx'
import type { DeadlineType } from '../types/types.ts';
import { Deadline } from './Deadline.tsx'


interface Props {
	deadlines: DeadlineType[]
}

export const ApproachingDeadlines = ({deadlines}: Props) => {
	return (
		<Card>
			<CardHeader>
				<CardTitle className={"font-semibold"}>Approaching deadlines</CardTitle>
				<CardAction>
					<Clock className={'text-slate-500 scale-80'} />
				</CardAction>
			</CardHeader>
			<CardContent className={"flex flex-col gap-2"}>
				{deadlines.map((deadline: DeadlineType) => (<Deadline key={deadline.id} {...deadline} />))}
			</CardContent>
		</Card>
	)
}
