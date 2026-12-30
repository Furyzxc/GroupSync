import { cx } from 'class-variance-authority'
import { differenceInCalendarDays, format } from 'date-fns'
import { useState } from 'react'
import { Badge } from '../../../components/ui/badge.tsx'
import { Checkbox } from '../../../components/ui/checkbox.tsx'
import {
	Field,
	FieldContent,
	FieldDescription,
	FieldGroup,
	FieldLabel,
} from '../../../components/ui/field.tsx'
import type { TaskType } from '../../Homepage'
import { Button } from '../../../components/ui/button.tsx'
import { Link } from '@tanstack/react-router'

export const Task = ({
	name,
	project_name,
	deadline,
	completed,
	id,
}: TaskType) => {
	const [checked, setChecked] = useState<boolean>(completed || false)
	const diff = differenceInCalendarDays(deadline || '', new Date())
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
					<FieldLabel
						htmlFor={`task-checkbox-${id}`}
						className={cx('text-sm', checked && 'line-through text-slate-500')}
					>
						{name}
					</FieldLabel>

					<FieldDescription className={'text-xs text-slate-500'}>
						{project_name}
					</FieldDescription>
				</FieldContent>
				<div>
					{deadline ? (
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
					) : (
						''
					)}
				</div>

				<Button nativeButton={false} variant={"secondary"} render={<Link to={`/tasks/$taskId`} params={{taskId: id}} />}>Edit</Button>
			</Field>
		</FieldGroup>
	)
}
