import type { LucideIcon } from 'lucide-react/types';
import { Button } from '../../../components/ui/button.tsx'
import { Card } from '../../../components/ui/card.tsx'


interface Props {
	title: string
	stat: number
	Icon: LucideIcon
	type?: 'warn' | 'info' | 'normal'
}

export const InfoCard = ({ title, stat, Icon, type }: Props) => {
	return (
		<Card className='w-full p-6 gap-0 flex flex-row justify-between items-center'>
			<div>
				<div className={'text-slate-500 text-xs'}>{title}</div>
				<div className={'text-2xl'}>{stat}</div>
			</div>
			<Button variant={type} size={'xl'}>
				<Icon className={'xl'} />
			</Button>
		</Card>
	)
}
