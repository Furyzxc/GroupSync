import { useEffect, useState } from 'react'
import { RouterProvider } from 'react-router'
import { useAuthMeQuery } from '@/features/Login/api.ts'
import { AuthContext, INITIAL_USER_DATA } from './AuthContext.ts'
import { router } from './router.tsx'

export const App = () => {
	const [isAuth, setIsAuth] = useState(false)
	const [userData, setUserData] = useState(INITIAL_USER_DATA)

	const { isSuccess, data } = useAuthMeQuery()

	useEffect(() => {
		if (isSuccess && data?.resultCode == 0) {
			const { id, email } = data.data
			setIsAuth(true)
			setUserData({
				userId: id,
				userEmail: email,
			})
		}
	}, [isSuccess, data])

	return (
		<AuthContext value={{ isAuth, setIsAuth, userData, setUserData }}>
			;
			<RouterProvider router={router} />
		</AuthContext>
	)
}
