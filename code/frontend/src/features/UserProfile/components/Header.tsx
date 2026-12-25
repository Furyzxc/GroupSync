import { LogOut } from 'lucide-react';
import { Avatar, AvatarFallback } from '../../../components/ui/avatar.tsx';
import { Badge } from '../../../components/ui/badge.tsx';
import { Button } from '../../../components/ui/button.tsx';
import { Card } from '../../../components/ui/card.tsx';
import { useLogoutMutation } from '../api/api.ts'

interface Props {
	name: string
	programme_code: string
	programme: string
	email: string
	year: number
	logout: () => void
}

export const Header = ({
	name,
	programme_code,
	logout,
	email,
	programme,
	year,
}: Props) => {
	const { mutate } = useLogoutMutation()

	const handleLogout = () => {
		logout()
		mutate()
	}

	return (
		<Card className='mx-auto w-full flex justify-between flex-row p-6 items-center'>
			<div className='flex gap-6'>
				<Avatar className={'h-15 w-15 hidden sm:block'}>
					<AvatarFallback className={'text-indigo-700 text-xl font-semibold'}>
						{name.slice(0, 2).toUpperCase()}
					</AvatarFallback>
				</Avatar>
				<div>
					<div className={'flex items-center gap-1'}>
						<span className={'text-2xl'}>{name}</span>
						<Badge
							className={'bg-violet-50 text-indigo-700 hidden sm:block'}
							variant='outline'
						>
							{programme_code}
						</Badge>
					</div>
					<div className={'flex items-center gap-1 text-slate-500'}>
						<span>{email}</span>
						<div
							className={
								'rounded-full w-2 h-2 bg-indigo-700 hidden md:hidden lg:block min-w-2'
							}
						/>
						<span className={'hidden md:hidden lg:block'}>
							{programme}, Year {year}
						</span>
					</div>
				</div>
			</div>
			<Button variant='destructive' onClick={handleLogout}>
				<LogOut />
				Log out
			</Button>
		</Card>
	)
}
