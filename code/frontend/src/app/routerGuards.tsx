import { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import { AuthContext } from '@/app/AuthContext.ts'

export const GuestGuard = () => {
	const { isAuth } = useContext(AuthContext)

	if (!isAuth) return <Navigate to={'/login'} />

	return <Outlet />
}

export const AuthGuard = () => {
	const { isAuth } = useContext(AuthContext)

	if (isAuth) return <Navigate to='/' replace />

	return <Outlet />
}
