import { cx } from 'class-variance-authority'
import { Bell } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '../../components/ui/button.tsx'

interface Props {
	children: ReactNode
}

export const Navbar = ({ children }: Props) => {
	return (
		<div
			className={
				'w-full h-14 pl-6 pr-6 border-b bg-white justify-between flex items-center'
			}
		>
			<p>{children}</p>
			<Button variant='outline' size='icon' className={'relative'}>
				<div
					className={cx(
						'rounded-full w-2 h-2 bg-indigo-700 absolute left-3.5 bottom-3.5'
					)}
				/>
				<Bell />
			</Button>
		</div>
	)
}
