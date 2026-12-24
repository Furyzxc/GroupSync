import { CardHeader, CardTitle } from '@/components/ui/card.tsx'

interface Props {
	title: string
}

export const ChatHeader = ({title}: Props) => {
	return (
		<CardHeader className='gap-1 border-b'>
			<CardTitle>{title}</CardTitle>
		</CardHeader>
	)
}
