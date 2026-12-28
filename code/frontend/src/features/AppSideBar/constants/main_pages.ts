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
		name: 'My Projects',
		path: '/projects',
		Icon: UserGroup,
	},
	{
		name: 'My Timetable',
		path: '/timetable',
		Icon: Calendar,
	},
	{
		name: 'My Tasks',
		path: '/tasks/create',
		Icon: SquareCheck,
	},
	{
		name: 'Meetings',
		path: '/meetings',
		Icon: CalendarDays,
	},
] as const
