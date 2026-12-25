import { Link } from '@tanstack/react-router'
import { useProjects, useProjectsQuery } from '@/features/Projects/api.ts'
import { Project } from '@/features/Projects/Project.tsx'
import { GroupChat } from '@/features/GroupChat/GroupChat.tsx'

export const Projects = () => {
	const { data } = useProjectsQuery()

	return (
		<div className='flex gap-5'>
			<Link params={{ id: '1' }} to={'/project/$id'}>
				1
			</Link>
			<Link params={{ id: '2' }} to={'/project/$id'}>
				2
			</Link>
			{data?.map(({ project_id, ...project }) => (
				<Project key={project_id} {...project} />
			))}
		</div>
	)
}
