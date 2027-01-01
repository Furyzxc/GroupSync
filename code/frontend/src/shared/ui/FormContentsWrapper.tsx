import type { ReactNode } from 'react'

interface Props {
	children: ReactNode
}

export const FormContentsWrapper = ({children}: Props) => {
	return <div className='flex flex-col gap-5'>{children}</div>
}
