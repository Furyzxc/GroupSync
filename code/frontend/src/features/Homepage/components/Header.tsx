import { Link } from '@tanstack/react-router';
import { PlusIcon } from 'lucide-react'
import { Button } from '../../../components/ui/button.tsx'


interface Props {
	name?: string
	hasGroup: boolean
}
export const Header = ({ name, hasGroup }: Props) => {
	return (
		<div className={'flex flex-row justify-between items-center mb-4 md:mb-0'}>
			<div role={'greeting-message'} className={'text-2xl font-semibold h-8'}>
				{name && 'Welcome back, ' + name.split(' ')[0]}
			</div>
			{hasGroup ? (
				<Button
					role={'schedule-meeting'}
					nativeButton={false}
					size={'s9'}
					className={'gap-2 flex flex-row'}
					render={<Link to={'/meetings'} />}
				>
					<PlusIcon data-icon='inline-start' />
					Schedule meeting
				</Button>
			) : (
				''
			)}
		</div>
	)
}
