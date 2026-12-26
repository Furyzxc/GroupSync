import { differenceInCalendarDays, format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarGroup } from '../../../components/ui/avatar.tsx';
import { Badge } from '../../../components/ui/badge.tsx';
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../components/ui/card.tsx';
import {
	Progress,
	ProgressIndicator,
	ProgressLabel,
	ProgressTrack,
	ProgressValue,
} from '../../../components/ui/progress.tsx'
import { Separator } from '../../../components/ui/separator.tsx'
import type { ProjectType } from '../types/types.ts';
import { hashToColor } from '../../../lib/hashToColor.ts'


export const ProjectCard = (p: ProjectType) => {
	const days = differenceInCalendarDays(p.deadline, new Date)
	const formattedDate = format(p.deadline, "dd MMM")
	return (
		<Card>
			<CardHeader className={'gap-2'}>
				<CardDescription className='text-xs'>{p.module_code}</CardDescription>
				<CardTitle className={'font-semibold text-4'}>{p.name}</CardTitle>
				<CardAction>
					<Badge className={"font-semibold"} variant={days == 0 ? "destructive" : days < 2 ? "warn" : undefined}>Due {days == 0 ? "Today" : formattedDate}</Badge>
				</CardAction>
				<CardDescription>{p.description}</CardDescription>
			</CardHeader>
			<CardContent>
				<Progress
					value={p.progress * 100}
					className='w-full max-w-sm gap-1 font-medium'
				>
					<ProgressLabel className={"text-slate-500"}>Progress</ProgressLabel>
					<ProgressValue className='font-medium' />
					<ProgressTrack>
						<ProgressIndicator className={hashToColor(p.id)} />
					</ProgressTrack>
				</Progress>
			</CardContent>
			<CardFooter className={'flex flex-col gap-2'}>
				<Separator />
				<div className={'w-full flex justify-between items-center'}>
					<AvatarGroup className='grayscale'>
						{p.members.map((m) => (
							<Avatar key={'avatar' + m}>
								<AvatarFallback>{m.slice(0, 2).toUpperCase()}</AvatarFallback>
							</Avatar>
						))}
					</AvatarGroup>
					<div className={"text-slate-500"}>{p.members.length} members</div>
				</div>
			</CardFooter>
		</Card>
	)
}
