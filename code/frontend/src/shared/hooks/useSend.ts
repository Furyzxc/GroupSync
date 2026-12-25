import { useContext } from 'react'
import { SendContext } from '@/routes/_authenticated/project.tsx'

export function useSend() {
	const context = useContext(SendContext)

	if (context === undefined) {
		throw new Error('useAuth must be used within an AuthProvider')
	}
	return context
}
