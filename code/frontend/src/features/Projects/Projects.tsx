import { Project } from '@/features/Projects/Project.tsx'
import { useProjectsQuery } from '@/features/Projects/api.ts'

export const Projects = () => {
	const { data } = useProjectsQuery()

	return (
		<div className='flex gap-5'>
			{data?.map(({ project_id, ...project }) => (
				<Project key={project_id} {...project} />
			))}
		</div>
	)
}
