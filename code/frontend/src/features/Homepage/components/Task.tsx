import { cx } from 'class-variance-authority';
import { differenceInCalendarDays, format } from 'date-fns';
import { useState } from 'react';
import { Badge } from '../../../components/ui/badge.tsx';
import { Checkbox } from '../../../components/ui/checkbox.tsx';
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from '../../../components/ui/field.tsx';
import { Skeleton } from '../../../components/ui/skeleton.tsx'
import type { TaskType } from '../types/types.ts';


interface Props extends Partial<TaskType> {
	isLoading: boolean
}

export const Task = ({
	name,
	project_name,
	deadline,
	completed,
	id,
	isLoading,
}: Props) => {
	const [checked, setChecked] = useState<boolean>(completed || false)
	const diff = deadline && differenceInCalendarDays(deadline, new Date())
	return (
		<FieldGroup className={'pt-3 pb-3'}>
			<Field orientation={'horizontal'} className={'gap-3'}>
				<Checkbox
					checked={checked}
					onCheckedChange={setChecked}
					id={`task-checkbox-${id}`}
					name={`task-checkbox-${id}`}
				/>
				<FieldContent>
					{isLoading ? <Skeleton className='h-2 w-80' /> : (
						<FieldLabel
							htmlFor={`task-checkbox-${id}`}
							className={cx(
								'text-sm',
								checked && 'line-through text-slate-500'
							)}
						>
							{name}
						</FieldLabel>
					) }
					{isLoading ? <Skeleton className='h-2 w-80' /> :(
						<FieldDescription className={'text-xs text-slate-500'}>
							{project_name}
						</FieldDescription>
					)}
				</FieldContent>
				<div>
					{diff && (
						<Badge
							className={'font-semibold'}
							variant={
								checked
									? 'success'
									: diff == 0
										? 'destructive'
										: diff >= 2
											? 'warn'
											: undefined
							}
						>
							{checked
								? 'Done'
								: diff == 0
									? 'Today'
									: format(deadline, 'dd MMM')}
						</Badge>
					)}
				</div>
			</Field>
		</FieldGroup>
	)
}
