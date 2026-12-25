import {
	Calendar,
	CalendarDays,
	HomeIcon,
	SquareCheck,
	UserGroup,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react/types'

interface Item {
	name: string
	path: string
	Icon: LucideIcon
}

export const MAIN_PAGES: Item[] = [
	{
		name: 'Home',
		path: '/',
		Icon: HomeIcon,
	},
	{
		name: 'My groups',
		path: '/groups',
		Icon: UserGroup,
	},
	{
		name: 'My timetable',
		path: '/timetable',
		Icon: Calendar,
	},
	{
		name: 'My tasks',
		path: '/tasks',
		Icon: SquareCheck,
	},
	{
		name: 'Meetings',
		path: '/meetings',
		Icon: CalendarDays,
	},
] as const
