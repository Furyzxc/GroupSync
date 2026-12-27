import type {ProjectType} from "../../Homepage";
import {EmptyProjects} from "./EmptyProjects.tsx";
import {Project} from "./Project.tsx";
import {ProjectsSkeletons} from "./ProjectsSkeletons.tsx";

interface Props {
	isLoading: boolean
	projects: ProjectType[]
}

export const Projects = ({isLoading, projects}: Props) => {
	return (
			<div className={'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'}>
				{isLoading ? (
					<ProjectsSkeletons />
				) : projects.length ? (
					projects.map((p) => (
						<Project key={p.id} {...p} />
					))
				) : (
					<div className={'col-span-3'}>
						<EmptyProjects />
					</div>
				)}
			</div>

	)
}
