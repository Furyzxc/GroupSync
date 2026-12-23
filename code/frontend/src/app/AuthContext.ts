import { type Dispatch, type SetStateAction, createContext } from 'react'

export interface UserData {
	userId: string | null
	userEmail: string | null
}

export interface AuthContext {
	isAuth: boolean
	setIsAuth: Dispatch<SetStateAction<boolean>>
	userData: UserData
	setUserData: Dispatch<SetStateAction<UserData>>
}

export const INITIAL_USER_DATA: UserData = {
	userId: null,
	userEmail: null,
}

export const AuthContext = createContext<AuthContext>({
	isAuth: false,
	userData: INITIAL_USER_DATA,
	setIsAuth: () => {},
	setUserData: () => {},
})
