import { useEffect } from 'react'
import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu.tsx'
import { useLogoutMutation } from '@/features/Navbar/api.ts'
import { useAuth } from '@/app/auth.tsx'
import { Link } from '@tanstack/react-router'

export const Navbar = () => {
	const { mutate, isSuccess, data } = useLogoutMutation()
	const { logout } = useAuth()

	useEffect(() => {
		if (isSuccess && data.resultCode === 0) {
			logout()
		}
	}, [isSuccess, data])
	return (
		<NavigationMenu>
			<NavigationMenuList>
				<NavigationMenuItem>
					<NavigationMenuLink
						render={<Link to='/' />}
						className={navigationMenuTriggerStyle()}
					>
						H
					</NavigationMenuLink>
				</NavigationMenuItem>
				<NavigationMenuItem>
					<NavigationMenuLink
						render={<Link to='/projects' />}
						className={navigationMenuTriggerStyle()}
					>
						P
					</NavigationMenuLink>
				</NavigationMenuItem>
				<NavigationMenuItem>
					<NavigationMenuLink
						render={<Link search={{redirect: "/"}} to='/login' />}
						className={navigationMenuTriggerStyle()}
					>
						L
					</NavigationMenuLink>
				</NavigationMenuItem>
				<NavigationMenuItem onClick={() => mutate()}>
					O
				</NavigationMenuItem>
			</NavigationMenuList>
		</NavigationMenu>
	)
}
