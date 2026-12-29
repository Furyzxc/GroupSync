import { cx } from 'class-variance-authority'
import { Bell } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '../../components/ui/button.tsx'

interface Props {
	children: ReactNode
}

export const GeneralHeader = ({ children }: Props) => {
	return (
		<div
			className={
				'w-full h-14 pl-6 pr-6 border-b bg-white justify-between flex items-center'
			}
		>
			<p>{children}</p>
			<Button variant='outline' size='s9' className={'relative'}>
				<div
					className={cx(
						'rounded-full w-2 h-2 bg-indigo-700 absolute left-4.75 bottom-4.75'
					)}
				/>
				<Bell/>
			</Button>
		</div>
	)
}
