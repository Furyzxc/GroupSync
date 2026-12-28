import { EmptyPlaceholder } from '../../../components/ui/EmptyPlaceholder.tsx'
import { Button } from '../../../components/ui/button.tsx'
import { SquareCheck } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { CardContent } from '../../../components/ui/card.tsx'

export const EmptyTasks = () => {
	return (
		<CardContent>
		<EmptyPlaceholder
			title={'No Tasks yet.'}
			description={
				"You haven't created any tasks yet. Get started by creating your first task."
			}
			Icon={SquareCheck}
		>
			<Button nativeButton={false} render={<Link to={"/tasks/create"}/>}>Create Task</Button>
		</EmptyPlaceholder>
		</CardContent>
	)
}
