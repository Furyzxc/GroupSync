import { EmptyPlaceholder } from '../../../components/ui/EmptyPlaceholder.tsx'
import { Button } from '../../../components/ui/button.tsx'
import { FolderCog } from 'lucide-react'

export const EmptyProjects = () => {
	return (
		<EmptyPlaceholder
			title={'No Projects yet.'}
			description={
				"You haven't created any projects yet. Get started by creating your first project."
			}
			Icon={FolderCog}
		>
			<Button>Create Project</Button>
			<Button variant='outline'>Join Project</Button>
		</EmptyPlaceholder>
	)
}
