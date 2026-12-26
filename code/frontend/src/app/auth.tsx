import React, { createContext, useEffect, useState } from 'react'
import { useAuthMeQuery, type UserData } from '@/features/Login/api/api.ts';


interface AuthState {
	isAuthenticated: boolean
	user: UserData | null
	logout: () => void
}

export const AuthContext = createContext<AuthState | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<UserData | null>(null)
	const [isAuthenticated, setIsAuthenticated] = useState(false)
	const { isSuccess, data, isFetched } = useAuthMeQuery()
	const [isInitialized, setIsInitialized] = useState(false)
	useEffect(() => {
		if (isSuccess && data?.resultCode == 0) {
			setUser(data.data)
			setIsAuthenticated(true)
		}
		console.log(data)

		if (isFetched) setIsInitialized(true)
	}, [data, isSuccess, isFetched])

	// Show loading state while checking auth
	if (!isInitialized) {
		return <div className='flex items-center justify-center'>Loading...</div>
	}

	const logout = () => {
		setUser(null)
		setIsAuthenticated(false)
	}
    console.log(isAuthenticated)
	return (
		<AuthContext.Provider value={{ isAuthenticated, user, logout }}>
			{children}
		</AuthContext.Provider>
	)
}
