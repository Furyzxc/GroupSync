import { cx } from 'class-variance-authority'
import { add, format } from 'date-fns';
import { useState, type ReactNode } from 'react';
import { Drawer, DrawerTrigger } from '../../../components/ui/drawer.tsx';
import type { TableEvent } from '../lib/utilis.ts';
import { EventContents } from './EventContents.tsx';


export const Event = ({ name, type, ...e }: TableEvent) => {
	if (!name || type == 'placeholder')
		return (
			<EventContainer>
				<DrawerTrigger
					className={
						'bg-green-100 h-16 rounded-xl flex items-center justify-around font-semibold cursor-pointer w-full'
					}
				>
					Available
				</DrawerTrigger>
				<EventContents
					isEditMode={true}
					name={null}
					type={'placeholder'}
					{...e}
				/>
			</EventContainer>
		)
	return (
		<EventContainer>
			<DrawerTrigger
				className={cx(
					'bg-green-100 h-16 cursor-pointer rounded-xl flex flex-col gap-3 p-2 justify-around w-full',
					type == 'college'
						? 'bg-sky-100 text-sky-900'
						: type == 'meeting'
							? 'bg-indigo-50 text-indigo-900'
							: 'bg-rose-100 text-amber-900'
				)}
			>
				<span className={'font-semibold truncate'}>{name}</span>
				<span className={'font-normal truncate'}>
					{e.location
						? e.location[0].toUpperCase() + e.location.slice(1)
						: type[0].toUpperCase() + type.slice(1)}{' '}
					• {format(e.date, 'HH:00')}-
					{format(add(e.date, { minutes: e.duration }), 'HH:00')}
				</span>
			</DrawerTrigger>
			<EventContents isEditMode={false} name={name} type={type} {...e} />
		</EventContainer>
	)
}

interface Props {
	children: ReactNode
}

function EventContainer({ children }: Props) {
	const [open, setOpen] = useState(false)
	return (
		<Drawer open={open} onOpenChange={setOpen} swipeDirection='right'>
			{children}
		</Drawer>
	)
}
