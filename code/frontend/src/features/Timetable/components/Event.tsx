import { cx } from 'class-variance-authority'
import type { TableEvent } from '../lib/utilis.ts'
import { format } from 'date-fns'

export const Event = ({ type, name, location, startTime, endTime }: TableEvent) => {
	if (type === null)
		return (
			<div
				className={
					'bg-green-100 w-full h-16 rounded-xl flex items-center justify-around font-semibold'
				}
			>
				Available
			</div>
		)
	return (
		<div
			className={cx(
				'bg-green-100 h-16 rounded-xl flex p-2 justify-around flex-col',
				type == 'college'
					? 'bg-sky-100 text-sky-900'
					: type == 'meeting'
						? 'bg-indigo-50 text-indigo-900'
						: 'bg-rose-100 text-amber-900'
			)}
		>
			<span className={"font-semibold w-3.5"}>{name}</span>
			<span className={"w-3.5 font-normal"}>{location ? location : type} • {format(startTime, "HH:00")}-{format(endTime, "HH:00")}</span>
		</div>
	)
}
