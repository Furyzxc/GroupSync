import { Navigate } from '@tanstack/react-router'
import { cx } from 'class-variance-authority'
import { LogOut } from 'lucide-react'
import { Avatar, AvatarFallback } from '../../../components/ui/avatar.tsx'
import { Badge } from '../../../components/ui/badge.tsx'
import { Button } from '../../../components/ui/button.tsx'
import { Card } from '../../../components/ui/card.tsx'
import { useAuth } from '../../../shared/hooks/useAuth.ts'
import { useLogoutMutation } from '../api/api.ts'

export const Header = () => {
	const { user, logout } = useAuth()
	const { mutate } = useLogoutMutation()

	const handleLogout = () => {
		logout()
		mutate()
	}

	if (!user) return <Navigate search={{ redirect: '' }} to='/login' />
	return (
		<Card className='mx-auto w-full flex justify-between flex-row p-6 items-center'>
			<div className='flex gap-6'>
				<Avatar className={'h-15 w-15 hidden sm:block'}>
					<AvatarFallback className={'text-indigo-700 text-xl font-semibold'}>
						{user?.name.slice(0, 2).toUpperCase()}
					</AvatarFallback>
				</Avatar>
				<div>
					<div className={'flex items-center gap-1'}>
						<span className={'text-2xl'}>{user.name}</span>
						<Badge
							className={'bg-violet-50 text-indigo-700 hidden sm:block'}
							variant='outline'
						>
							{user.programme_code}
						</Badge>
					</div>
					<div className={'flex items-center gap-1 text-slate-500'}>
						<span>{user.email}</span>
						<div
							className={cx(
								'rounded-full w-2 h-2 bg-indigo-700 hidden md:block'
							)}
						/>
						<span className={'hidden md:block'}>{user.programme}</span>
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
