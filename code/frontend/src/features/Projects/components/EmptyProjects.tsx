import { FolderCog } from 'lucide-react'
import { Button } from '../../../components/ui/button.tsx'
import { EmptyPlaceholder } from '../../../components/ui/EmptyPlaceholder.tsx'
import { JoinProject } from './JoinProject.tsx'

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
			<JoinProject />
		</EmptyPlaceholder>
	)
}
