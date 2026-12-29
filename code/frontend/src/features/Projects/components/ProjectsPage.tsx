import { Link } from '@tanstack/react-router'
import { PlusIcon } from 'lucide-react'
import { Button } from '../../../components/ui/button.tsx'
import { Container } from '../../../components/ui/container.tsx'
import { useDashboardQuery } from '../../Homepage'
import { GeneralHeader } from '../../GeneralHeader'
import { JoinProject } from './JoinProject.tsx'
import { Projects } from './Projects.tsx'

export const ProjectsPage = () => {
	const { isLoading, data } = useDashboardQuery()

	return (
		<div>
			<GeneralHeader>My Projects</GeneralHeader>
			<Container>
				<div className={'flex flex-col gap-6'}>
					<div className={'flex flex-row justify-between'}>
						<div>
							<div className={'text-lg font-semibold'}>My Projects</div>
							<div className={'text-slate-500 text-sm hidden md:block'}>
								Manage your active DCU module projects and track team
								completion.
							</div>
						</div>
						<div className={'flex flex-row gap-2'}>
							<JoinProject />
							<Button nativeButton={false} render={<Link to={'/projects/create'} />}>
								<PlusIcon />
								Create Project
							</Button>
						</div>
					</div>
					<Projects
						isLoading={isLoading}
						projects={data?.data.projects || []}
					/>
				</div>
			</Container>
		</div>
	)
}
