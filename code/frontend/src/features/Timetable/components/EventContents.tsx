import { format } from 'date-fns';
import { Building, Calendar, ChartNoAxesGantt, Clock, FileIcon, Hourglass, MapPin } from 'lucide-react';
import { Button } from '../../../components/ui/button.tsx';
import { DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from '../../../components/ui/drawer.tsx';
import { Separator } from '../../../components/ui/separator.tsx';
import { useState } from 'react'
import { EventEditing } from './EventEditing.tsx'
import type { TableEvent } from '../lib/utilis.ts'

interface IProps extends TableEvent{
	isEditMode: boolean;
}

export const EventContents = ({isEditMode, ...e}: IProps) => {
	const [editMode, setEditMode] = useState(isEditMode);

	if (editMode || !e.name) {
		return <EventEditing {...e} />
	}

	return (
		<DrawerContent className={'flex flex-col gap-8'}>
			<DrawerHeader className={"pl-10"}>
				<DrawerTitle className={"text-xl font-semibold"}>{e.name}</DrawerTitle>
				<DrawerDescription className={"text-sm"}>
					{e.location == 'online' ? 'online' : 'On campus'}
				</DrawerDescription>
			</DrawerHeader>
			<Separator />
			<div className={'pl-4 flex flex-col gap-6'}>
				<div className={'flex gap-2 items-center'}>
					<div>
						<ChartNoAxesGantt />
					</div>
					<div>
						<div className={'text-sm'}>
							{e.type[0].toUpperCase() + e.type.slice(1)}
						</div>
					</div>
				</div>
				{e.description && (
					<div className={'flex gap-2 items-center'}>
						<div>
							<FileIcon />
						</div>
						<div>
							<div className={'font-semibold text-sm'}>Description</div>
							<div className={'text-sm'}>{e.description}</div>
						</div>
					</div>
				)}
				{e.location && (
					<div className={'flex gap-2 items-center'}>
						<div>
							<MapPin />
						</div>
						<div>
							<div className={'font-semibold text-sm"'}>Location</div>
							<div className={'text-sm'}>{e.location}</div>
						</div>
					</div>
				)}
				{e.building_name && (
					<div className={'flex gap-2 items-center '}>
						<div>
							<Building />
						</div>
						<div>
							<div className={'font-semibold text-sm"'}>Building name</div>
							<div className={'text-sm'}>{e.building_name}</div>
						</div>
					</div>
				)}
				<div className={'flex gap-2 items-center'}>
					<div>
						<Calendar />
					</div>
					<div>
						<div className={'text-sm'}>{format(e.startTime, 'dd/MM/y')}</div>
					</div>
				</div>
				<div className={'flex gap-2 items-center'}>
					<div>
						<Calendar />
					</div>
					<div>
						<div className={'text-sm'}>{format(e.startTime, 'EEEE')}</div>
					</div>
				</div>
				<div className={'flex gap-2 items-center'}>
					<div>
						<Clock />
					</div>
					<div>
						<div className={'text-sm'}>{format(e.startTime, 'HH:mm')}</div>
					</div>
				</div>
				<div className={'flex gap-2 items-center'}>
					<div>
						<Hourglass />
					</div>
					<div>
						<div className={'text-sm'}>{e.duration / 60}h</div>
					</div>
				</div>
			</div>
			<DrawerFooter>
				<Button onClick={() => setEditMode(prev => !prev)}>Edit</Button>
			</DrawerFooter>
		</DrawerContent>
	)
}
