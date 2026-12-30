import { format } from 'date-fns';
import {
	Building,
	Calendar,
	Clock,
	FileIcon,
	FileType,
	Hourglass,
	MapPin,
	X,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Button } from '../../../components/ui/button.tsx';
import { DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from '../../../components/ui/drawer.tsx';
import type { TableEvent } from '../lib/utilis.ts';
import { EventForm } from './EventForm.tsx';


interface IProps extends TableEvent {
	isEditMode: boolean
}

export const EventContents = ({ isEditMode, ...e }: IProps) => {
	const [editMode, setEditMode] = useState(isEditMode)

	if (editMode) {
		return <EventForm {...e} />
	}

	return (
		<DrawerContent className={'flex flex-col gap-8'}>
			<DrawerHeader className={'ml-2 border-l-6 border-indigo-700'}>
				<div className={'flex flex-row justify-between'}>
					<div>
						<DrawerTitle className={'text-xl font-semibold'}>
							{e.name}
						</DrawerTitle>
						<DrawerDescription className={'text-base'}>
							{e.location == 'online' ? 'online' : 'On campus'}
						</DrawerDescription>
					</div>
					<DrawerClose render={<Button variant={'ghost'} size={'icon'} />}>
						<X />
					</DrawerClose>
				</div>
			</DrawerHeader>
			<div className={'pl-4 flex flex-col gap-6'}>
				<Wrapper>
					<div>
						<FileType className={'text-neutral-500'} />
					</div>
					<div>
						<div className={'text-base'}>
							{e.type[0].toUpperCase() + e.type.slice(1)}
						</div>
					</div>
				</Wrapper>
				{e.description && (
					<Wrapper>
						<div>
							<FileIcon className='text-neutral-500' />
						</div>
						<div className={'flex flex-col justify-between'}>
							<div className={'font-semibold text-sm'}>Description</div>
							<div className={'text-base'}>{e.description}</div>
						</div>
					</Wrapper>
				)}
				{e.location && (
					<Wrapper>
						<div>
							<MapPin className='text-neutral-500' />
						</div>
						<div className={'flex flex-col justify-between'}>
							<div className={'font-semibold text-sm'}>Location</div>
							<div className={'text-base'}>{e.location}</div>
						</div>
					</Wrapper>
				)}
				{e.building_name && (
					<Wrapper>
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
					</Wrapper>
				)}
				<Wrapper>
					<div>
						<Calendar className='text-neutral-500' />
					</div>
					<div>
						<div className={'text-base'}>{format(e.date, 'dd/MM/y')}</div>
					</div>
				</Wrapper>
				<Wrapper>
					<div>
						<Calendar className='text-neutral-500' />
					</div>
					<div>
						<div className={'text-base'}>{format(e.date, 'EEEE')}</div>
					</div>
				</Wrapper>
				<Wrapper>
					<div>
						<Clock className='text-neutral-500' />
					</div>
					<div>
						<div className={'text-base'}>{format(e.date, 'HH:mm')}</div>
					</div>
				</Wrapper>
				<Wrapper>
					<div>
						<Hourglass className='text-neutral-500' />
					</div>
					<div>
						<div className={'text-base'}>{e.duration / 60}h</div>
					</div>
				</Wrapper>
			</div>
			<DrawerFooter>
				{e.type == 'personal' ? (
					<Button onClick={() => setEditMode((prev) => !prev)}>Edit</Button>
				) : (
					''
				)}
			</DrawerFooter>
		</DrawerContent>
	)
}

function Wrapper({ children }: { children: ReactNode }) {
	return <div className={'flex gap-4 items-center'}>{children}</div>
}
