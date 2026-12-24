import React, { createContext, useContext, useEffect, useState } from 'react'
import { useAuthMeQuery } from '@/features/Login/api.ts'

interface User {
	id: string
	email: string
}

interface AuthState {
	isAuthenticated: boolean
	user: User | null
	logout: () => void
}

const AuthContext = createContext<AuthState | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<User | null>(null)
	const [isAuthenticated, setIsAuthenticated] = useState(false)
	const { isSuccess, data, isFetched } = useAuthMeQuery()
  const [isInitialized, setIsInitialized] = useState(false)

	useEffect(() => {
		if (isSuccess && data?.resultCode == 0) {
			const { id, email } = data.data
			setUser({ id, email })
			setIsAuthenticated(true)
		}

		if (isFetched) setIsInitialized(true)
	}, [data, isSuccess])

	// Show loading state while checking auth
	if (!isInitialized) {
		return (
			<div className='flex items-center justify-center min-h-screen'>
				Loading...
			</div>
		)
	}

	const logout = () => {
		setUser(null)
		setIsAuthenticated(false)
	}

	return (
		<AuthContext.Provider value={{ isAuthenticated, user, logout }}>
			{children}
		</AuthContext.Provider>
	)
}

export function useAuth() {
	const context = useContext(AuthContext)

	if (context === undefined) {
		throw new Error('useAuth must be used within an AuthProvider')
	}
	return context
}
