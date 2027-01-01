import type { ReactNode } from 'react'

interface Props {
	children: ReactNode
}

export const Container = ({children}: Props) => (
	<div className={"flex flex-col gap-6 p-6 h-full"}>{children}</div>
)
