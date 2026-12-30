import { differenceInCalendarDays, format } from 'date-fns'
import { AvatarGroup, UserAvatar } from '../../../components/ui/avatar.tsx'
import { Badge } from '../../../components/ui/badge.tsx'
import { Button } from '../../../components/ui/button.tsx'
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle
} from '../../../components/ui/card.tsx'
import {
	Progress,
	ProgressIndicator,
	ProgressLabel,
	ProgressTrack,
	ProgressValue
} from '../../../components/ui/progress.tsx'
import { Separator } from '../../../components/ui/separator.tsx'
import { Skeleton } from '../../../components/ui/skeleton.tsx'
import { hashToColor, hashToRevColor } from '../../../lib/hashToColor.ts'
import type { ProjectType } from '../../Homepage'
import { Link } from '@tanstack/react-router'

export const Project = (p: ProjectType) => {
	const days = p.deadline && differenceInCalendarDays(p.deadline, new Date())
	const formattedDate = p.deadline && format(p.deadline, 'dd MMM y')

	const isSubmitted = p.progress * 100 == 100
	const isLate = !isSubmitted && typeof days == "number" &&	days <= 0
	const isSoon = !isSubmitted && typeof days == "number" &&	days <= 7
	const colors = hashToColor(p.id)
	const revColors = hashToRevColor(p.id)
	return (
		<Card>
			<CardHeader className={'gap-2'}>
				<CardDescription className='text-xs'>
					<Badge className={colors.bg + " " + colors.text}>{p.module_code ? p.module_code : ''}</Badge>
				</CardDescription>
				{p.name ? (
					<CardTitle className={'font-semibold text-4'}>{p.name}</CardTitle>
				) : (
					<Skeleton className={'h-4 w-80'} />
				)}
				{p.role && (
					<CardAction>
						<Badge
							className={''}
						>
							{p.role[0].toUpperCase() + p.role.slice(1)}
						</Badge>
					</CardAction>
				)}
				{p.description ? (
					<CardDescription>{p.description}</CardDescription>
				) : ""}
			</CardHeader>
			<CardContent>
				<Progress
					value={p.progress ? p.progress * 100 : 0}
					className='w-full max-w-sm gap-1 font-medium'
				>
					<ProgressLabel>{p.deadline ? <div className={isLate ? "text-destructive" : isSoon ? "text-warn" : ""}><span className={(!isLate && !isSoon) ? "text-slate-500" : ""}>Deadline: </span><span>{!isSubmitted && days == 0 ? 'Today' : formattedDate}</span></div> : "Progress"}</ProgressLabel>
					<ProgressValue className='font-medium' />
					<ProgressTrack>
						<ProgressIndicator className={p.id && revColors.bg} />
					</ProgressTrack>
				</Progress>
			</CardContent>
			<CardFooter className={'flex flex-col gap-2'}>
				<Separator />
				<div className={'w-full flex justify-between items-center'}>
					<AvatarGroup className=''>

						{p.members?.map((m) => (
									<UserAvatar {...m} key={`active-group-members-${m.id}`} />
								))}
					</AvatarGroup>
					<Button nativeButton={false} render={<Link to={`/projects/$projectId`} params={{projectId: p.id}}/>}>Open project</Button>
				</div>
			</CardFooter>
		</Card>
	)
}
