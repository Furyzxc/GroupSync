import { differenceInCalendarDays, format } from 'date-fns';
import { AvatarGroup, UserAvatar } from '../../../components/ui/avatar.tsx';
import { Badge } from '../../../components/ui/badge.tsx';
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../components/ui/card.tsx';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '../../../components/ui/progress.tsx';
import { Separator } from '../../../components/ui/separator.tsx';
import { Skeleton } from '../../../components/ui/skeleton.tsx'
import { hashToRevColor } from '../../../lib/hashToColor.ts'
import type { ProjectType } from '../types/types.ts';


interface Props extends Partial<ProjectType> {
	isLoading: boolean
}

export const ProjectCard = (p: Props) => {
	const days = p.deadline && differenceInCalendarDays(p.deadline, new Date())
	const formattedDate = p.deadline && format(p.deadline, 'dd MMM')
	return (
		<Card>
			<CardHeader className={'gap-2'}>
				<CardDescription className='text-xs'>
					{p.module_code ? p.module_code : ''}
				</CardDescription>
				{p.name ? (
					<CardTitle className={'font-semibold text-4'}>{p.name}</CardTitle>
				) : (
					<Skeleton className={'h-4 w-80'} />
				)}
				{typeof days == "number" && (
					<CardAction>
						<Badge
							className={'font-semibold'}
							variant={
								days == 0 ? 'destructive' : days < 2 ? 'warn' : undefined
							}
						>
							Due {days == 0 ? 'Today' : formattedDate}
						</Badge>
					</CardAction>
				)}
				{p.description ? (
					<CardDescription>{p.description}</CardDescription>
				) : (
					<Skeleton className={'h-4 w-80'} />
				)}
			</CardHeader>
			<CardContent>
				<Progress
					value={p.progress ? p.progress * 100 : 0}
					className='w-full max-w-sm gap-1 font-medium'
				>
					<ProgressLabel className={'text-slate-500'}>Progress</ProgressLabel>
					<ProgressValue className='font-medium' />
					<ProgressTrack>
						<ProgressIndicator className={p.id && hashToRevColor(p.id).bg} />
					</ProgressTrack>
				</Progress>
			</CardContent>
			<CardFooter className={'flex flex-col gap-2'}>
				<Separator />
				<div className={'w-full flex justify-between items-center'}>
					<AvatarGroup className=''>
						{p.isLoading
							? Array.from({ length: 3 }).map(() => (
									<Skeleton className='size-10 shrink-0 rounded-full' />
								))
							: p.members?.map((m) => (
									<UserAvatar {...m} key={`active-group-members-${m.id}`} />
								))}
					</AvatarGroup>
					<div className={'text-slate-500'}>
						{p.members && p.members.length + ' members'}
					</div>
				</div>
			</CardFooter>
		</Card>
	)
}
