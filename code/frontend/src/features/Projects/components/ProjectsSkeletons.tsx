import { Skeleton } from '../../../components/ui/skeleton.tsx'

export const ProjectsSkeletons = () => {
	return Array.from({length: 3}).map((_ , i) => (<Skeleton key={"Project-skeleton" + i} className={"h-57 w-86"} />))
}
