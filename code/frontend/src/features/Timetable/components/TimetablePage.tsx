import { GeneralHeader } from '../../GeneralHeader';
import { Outlet } from '@tanstack/react-router'


export const TimetablePage = () => {
	return (
		<div>
			<GeneralHeader>My Timetable</GeneralHeader>
			<Outlet />
		</div>
	)
}
