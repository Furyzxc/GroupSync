import type { LucideIcon } from 'lucide-react/types';
import { Button } from '../../../components/ui/button.tsx'
import { Card } from '../../../components/ui/card.tsx'
import { Skeleton } from '../../../components/ui/skeleton.tsx'


interface Props {
	title: string
	stat?: number
	Icon: LucideIcon
	isLoading: boolean
	type?: 'warn' | 'info' | 'normal'
}

export const InfoCard = ({ title, stat, Icon, type, isLoading }: Props) => {
	return (
		<Card className='w-full p-6 gap-0 flex flex-row justify-between items-center'>
			<div>
				<div className={'text-slate-500 text-xs'}>{title}</div>
				{isLoading ? <span><Skeleton className="h-8 -w-2"/></span> : <div role={"stat"} className={'text-2xl'}>{stat}</div>}
			</div>
			<Button variant={type} size={'xl'}>
				<Icon className={'xl'} />
			</Button>
		</Card>
	)
}
