import {
	ChevronLeft,
	ChevronRight,
	GraduationCap,
	Pencil,
	PlusIcon,
} from 'lucide-react'
import { Badge } from '../../../components/ui/badge.tsx'
import { Button } from '../../../components/ui/button.tsx'
import { Card } from '../../../components/ui/card.tsx'
import type { ViewType } from '../api/api.ts'

interface Props {
	startDate: Date
	view: ViewType
	module_code: string
}

const TIMETABLE_TYPE = {
	"day": "Daily",
	"week": "Weekly",
	"month": "Monthly",
}

export const TimetableHeader = ({ module_code, view}: Props) => {
	return (
		<div className={'flex flex-col gap-4'}>
			<div className={'flex flex-row justify-between items-center'}>
				<div className={'flex flex-col'}>
					<div className={'font-semibold text-2xl'}>{TIMETABLE_TYPE[view]} timetable</div>
					<div className={'text-slate-500 text-sm flex-nowrap flex gap-1'}>
						<span>Week of 23–27 November 2026</span>
						<span className={'hidden md:flex gap-1'}>
							• Programme
							<span className={'font-medium text-black'}>{module_code}</span>
						</span>
					</div>
				</div>
				<div className={'flex flex-row gap-2 items-center'}>
					<Badge className={'hidden sm:flex'}>
						<GraduationCap data-icon='inline-start' />
						Code: {module_code}
					</Badge>
					<Button>
						<PlusIcon /> Add entry
					</Button>
				</div>
			</div>
			<Card className='flex flex-row justify-between h-8.5 items-center pl-3 pr-3'>
				<div className={'flex flex-row gap-4'}>
					<div className={'flex flex-row gap-2'}>
						<Button size={'icon'} variant={'ghost'}>
							<ChevronLeft />
						</Button>
						<Button size={'icon'} variant={'ghost'}>
							<ChevronRight />
						</Button>
					</div>
					<div className='flex-row gap-6 hidden lg:flex'>
						<div className='flex flex-row items-center gap-2'>
							<div className={'rounded-full w-3 h-3 bg-sky-600'} />
							<div className={'text-xs font-medium'}>University lectures</div>
						</div>
						<div className='flex flex-row items-center gap-2'>
							<div className={'rounded-full w-3 h-3 bg-indigo-600'} />
							<div className={'text-xs font-medium'}>
								Scheduled group meetings
							</div>
						</div>
						<div className='flex flex-row items-center gap-2'>
							<div className={'rounded-full w-3 h-3 bg-amber-600'} />
							<div className={'text-xs font-medium'}>Personal commitments</div>
						</div>
						<div className='flex flex-row items-center gap-2'>
							<div className={'rounded-full w-3 h-3 bg-green-600'} />
							<div className={'text-xs font-medium'}>Available periods</div>
						</div>
					</div>
				</div>
				<Button variant={'ghost'}>
					<Pencil />
					Edit entries
				</Button>
			</Card>
		</div>
	)
}
