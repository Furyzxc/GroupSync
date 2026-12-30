import { cx } from 'class-variance-authority';
import { add, format } from 'date-fns'
import { Drawer, DrawerTrigger } from '../../../components/ui/drawer.tsx'
import type { TableEvent } from '../lib/utilis.ts';
import { EventContents } from './EventContents.tsx';


export const Event = ({ name, type, ...e }: TableEvent) => {
	if (!name || type == 'placeholder')
		return (
			<Drawer swipeDirection='right'>
				<DrawerTrigger
					className={
						'bg-green-100 h-16 rounded-xl flex items-center justify-around font-semibold cursor-pointer w-full'
					}
				>
					Available
				</DrawerTrigger>
				<EventContents isEditMode={true} name={""} type={"meeting"} {...e} />
			</Drawer>
		)
	return (
		<Drawer swipeDirection='right'>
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
					{e.location ? e.location : type[0].toUpperCase() + type.slice(1)} •{' '}
					{format(e.startTime, 'HH:00')}-
					{format(add(e.startTime, { minutes: e.duration }), 'HH:00')}
				</span>
			</DrawerTrigger>
			<EventContents isEditMode={false} name={name} type={type} {...e} />
		</Drawer>
	)
}
