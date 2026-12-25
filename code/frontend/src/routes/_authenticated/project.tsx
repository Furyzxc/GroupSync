import { createFileRoute, Outlet } from '@tanstack/react-router'
import { createContext } from 'react'
import { useProjects, type SendArgs } from '@/features/Projects/api.ts'
import { Projects } from '@/features/Projects/Projects.tsx'

type SendMessageContextState = (args: SendArgs) => void
export const SendContext = createContext<SendMessageContextState | undefined>(
	undefined
)

export const Route = createFileRoute('/_authenticated/project')({
	component: () => {
		const { send } = useProjects()
		return (
			<div className='grid grid-cols-2 gap-10'>
				<SendContext value={send}>
					<Projects />
					<Outlet />
				</SendContext>
			</div>
		)
	},
})
