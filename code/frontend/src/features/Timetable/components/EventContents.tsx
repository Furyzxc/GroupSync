import { format } from 'date-fns'
import {
	Building,
	Calendar,
	Clock,
	FileIcon,
	FileType,
	Hourglass,
	MapPin,
} from 'lucide-react'
import { useState } from 'react'
import { Button } from '../../../components/ui/button.tsx'
import {
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
} from '../../../components/ui/drawer.tsx'
import { Separator } from '../../../components/ui/separator.tsx'
import type { IEvent } from '../api/api.ts'
import { EventEditing } from './EventEditing.tsx'

interface IProps extends IEvent {
	isEditMode: boolean
}

export const EventContents = ({ isEditMode, ...e }: IProps) => {
	const [editMode, setEditMode] = useState(isEditMode)

	if (editMode) {
		return <EventEditing {...e} />
	}

	return (
		<DrawerContent className={'flex flex-col gap-8'}>
			<DrawerHeader className={'pl-10'}>
				<DrawerTitle className={'text-xl font-semibold'}>{e.name}</DrawerTitle>
				<DrawerDescription className={'text-base'}>
					{e.location == 'online' ? 'online' : 'On campus'}
				</DrawerDescription>
			</DrawerHeader>
			<Separator />
			<div className={'pl-4 flex flex-col gap-6'}>
				<div className={'flex gap-4 items-center'}>
					<div>
						<FileType className={'text-neutral-500'} />
					</div>
					<div>
						<div className={'text-base'}>
							{e.type[0].toUpperCase() + e.type.slice(1)}
						</div>
					</div>
				</div>
				{e.description && (
					<div className={'flex gap-4 items-center'}>
						<div>
							<FileIcon className='text-neutral-500' />
						</div>
						<div className={'flex flex-col justify-between'}>
							<div className={'font-semibold text-sm'}>Description</div>
							<div className={'text-base'}>{e.description}</div>
						</div>
					</div>
				)}
				{e.location && (
					<div className={'flex gap-4 items-center'}>
						<div>
							<MapPin className='text-neutral-500' />
						</div>
						<div className={'flex flex-col justify-between'}>
							<div className={'font-semibold text-sm'}>Location</div>
							<div className={'text-base'}>{e.location}</div>
						</div>
					</div>
				)}
				{e.building_name && (
					<div className={'flex gap-4 items-center '}>
						<div>
							<Building className='text-neutral-500' />
						</div>
						<div className={'flex flex-col justify-between'}>
							<div className={'font-semibold text-sm'}>Building</div>
							<div className={'text-base'}>
								{e.location
									? e.location.includes('.') &&
										e.location.split('.')[0] == 'GLA'
										? 'Glasnevin Campus, '
										: ''
									: ''}
								{e.building_name}
							</div>
						</div>
					</div>
				)}
				<div className={'flex gap-4 items-center'}>
					<div>
						<Calendar className='text-neutral-500' />
					</div>
					<div>
						<div className={'text-base'}>{format(e.startTime, 'dd/MM/y')}</div>
					</div>
				</div>
				<div className={'flex gap-4 items-center'}>
					<div>
						<Calendar className='text-neutral-500' />
					</div>
					<div>
						<div className={'text-base'}>{format(e.startTime, 'EEEE')}</div>
					</div>
				</div>
				<div className={'flex gap-4 items-center'}>
					<div>
						<Clock className='text-neutral-500' />
					</div>
					<div>
						<div className={'text-base'}>{format(e.startTime, 'HH:mm')}</div>
					</div>
				</div>
				<div className={'flex gap-4 items-center'}>
					<div>
						<Hourglass className='text-neutral-500' />
					</div>
					<div>
						<div className={'text-base'}>{e.duration / 60}h</div>
					</div>
				</div>
			</div>
			<DrawerFooter>
				<Button onClick={() => setEditMode((prev) => !prev)}>Edit</Button>
			</DrawerFooter>
		</DrawerContent>
	)
}
