import { Skeleton } from '../../../components/ui/skeleton.tsx'

export const ProjectsSkeletons = () => {
	return Array.from({length: 3}).map(() => (<Skeleton className={"h-57 w-86"} />))
}
