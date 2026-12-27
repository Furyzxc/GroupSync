import { useMemo, useState } from 'react';
import { Button } from '../../../components/ui/button.tsx';
import { CardContent, CardFooter } from '../../../components/ui/card.tsx';
import { Checkbox } from '../../../components/ui/checkbox.tsx';
import { Field, FieldLabel } from '../../../components/ui/field.tsx';
import { Input } from '../../../components/ui/input.tsx';
import { Label } from '../../../components/ui/label.tsx';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../../../components/ui/select.tsx';
import { Textarea } from '../../../components/ui/textarea.tsx';
import type { ProjectType, TaskType } from '../../Homepage'
import { DifficultyField } from './DifficultyField.tsx';


interface Props extends Partial<TaskType>{
	projects: ProjectType[]
}

const toLabelValue = (projects: ProjectType[]) => {
	return projects.map((p) => ({ label: p.name, value: p.id }))
}

export const TaskForm = (p: Props) => {
	const [open, setOpen] = useState(!!p.id)
	const [checked, setChecked] = useState<boolean>(!!p.project_id)
	const [selected, setSelected] = useState<string | null>(p.project_id || null)
	const projects = useMemo(() => toLabelValue(p.projects), [p.projects])
	return (
		<>
			<CardContent>
				<form id={'task-creation-form'}>
					<div className='flex flex-col gap-5'>
						{projects.length ? (
							<Field orientation='horizontal'>
								<Checkbox
									id='finder-pref-9k2-hard-disks-ljj-checkbox'
									name='finder-pref-9k2-hard-disks-ljj-checkbox'
									checked={checked}
									onCheckedChange={setChecked}
								/>
								<FieldLabel
									htmlFor='finder-pref-9k2-hard-disks-ljj-checkbox'
									className='font-normal'
								>
									Project task
								</FieldLabel>
							</Field>
						) : (
							''
						)}
						<div className='grid gap-2'>
							<Label htmlFor='task-name'>Name</Label>

							<Input
								id='task-name'
								type='text'
								placeholder='Enter the task'
								required
							/>
						</div>
						{checked && projects.length ? (
							<div className='grid gap-2'>
								<div className='flex items-center'>
									<Label htmlFor='task-description'>Project</Label>
								</div>
								<Select
									items={projects}
									value={selected}
									onValueChange={(v) => setSelected(v)}
								>
									<SelectTrigger className='w-full max-w-48'>
										<SelectValue placeholder='Select a project' />
									</SelectTrigger>
									<SelectContent>
										<SelectGroup>
											<SelectLabel>Active Projects</SelectLabel>
											{projects.map((item) => (
												<SelectItem
													key={`task-select-${item.value}`}
													value={item.value}
												>
													{item.label}
												</SelectItem>
											))}
										</SelectGroup>
									</SelectContent>
								</Select>
							</div>
						) : (
							''
						)}
						{checked || open ? (
							<>
								<div className='grid gap-2'>
									<div className='flex items-center'>
										<Label htmlFor='task-description'>Deadline date</Label>
									</div>
									<Input id='task-deadline' type='date' required={checked} />
								</div>
								<div className='grid gap-2'>
									<Label htmlFor='time-to'>Deadline time</Label>
									<Input
										id='time-to'
										type='time'
										step='1'
										required={checked}
										defaultValue='23:59:59'
										className='appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none'
									/>
								</div>
							</>
						) : (
							''
						)}
						{checked ? <DifficultyField /> : ''}
						{selected && checked ? (
							<div className='grid gap-2'>
								<div className='flex items-center'>
									<Label htmlFor='task-members'>Assignees</Label>
								</div>
								<Input id='task-members' placeholder={'Choose people who will do the task'} />
							</div>
						) : (
							''
						)}
						{checked || open ? (
							<>
								<div className='grid gap-2'>
									<div className='flex items-center'>
										<Label htmlFor='task-description'>Description</Label>
									</div>
									<Textarea
										id='task-description'
										placeholder={'Enter the description'}
									/>
								</div>
							</>
						) : (
							''
						)}
					</div>
				</form>
			</CardContent>
			<CardFooter className='flex-col gap-2'>
				<Button form={'task-creation-form'} type='submit' className='w-full'>
					Add new task
				</Button>
				<Button
					onClick={() => setOpen(!open)}
					variant={'secondary'}
					className='w-full'
				>
					{checked || open ? 'Close' : 'More options'}
				</Button>
			</CardFooter>
		</>
	)
}
