import { Card } from '../../../components/ui/card.tsx'

interface Props {
	title: string
	stats: number
	description: string
}

export const UserCard = ({stats, description, title}: Props) => {
	return <Card className='mx-auto w-full p-6 gap-0'>
		<div className={"text-slate-500 text-xs"}>{title}</div>
		<div className={"text-2xl"}>{stats}</div>
		<div className={"text-slate-500 text-xs"}>{description}</div>
	</Card>
}
