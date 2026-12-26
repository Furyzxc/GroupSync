import type { LucideIcon } from 'lucide-react/types'
import type { ReactNode } from 'react'
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from './empty.tsx'

interface Props {
	title: string
	description: string
	children?: ReactNode
	Icon?: LucideIcon
}

export const EmptyPlaceholder = ({
																	 title,
																	 description,
																	 children,
																	 Icon,
																 }: Props) => {
	return (
		<Empty>
			<EmptyHeader>
				{Icon && (
					<EmptyMedia variant='icon'>
						<Icon />
					</EmptyMedia>
				)}
				<EmptyTitle>{title}</EmptyTitle>
				<EmptyDescription>{description}</EmptyDescription>
			</EmptyHeader>
			{children && (
				<EmptyContent className='flex-row justify-center gap-2'>
					{children}
				</EmptyContent>
			)}
		</Empty>
	)
}
