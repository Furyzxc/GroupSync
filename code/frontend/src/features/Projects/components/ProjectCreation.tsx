import { useState } from 'react';
import { Button } from '../../../components/ui/button.tsx';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../components/ui/card.tsx';
import { Input } from '../../../components/ui/input.tsx';
import { Label } from '../../../components/ui/label.tsx';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../../../components/ui/select.tsx';
import { Textarea } from '../../../components/ui/textarea.tsx';
import { Navbar } from '../../Navbar/Navbar.tsx'
import { Container } from '../../../components/ui/container.tsx'


const items = [
	{ label: 'Software development', value: 1 },
	{ label: 'UI UX Group 12', value: 2 },
	{ label: 'Networks 2', value: 3 },
]

export const ProjectCreation = () => {
	const [open, setOpen] = useState(false);
	return (
		<div>
			<Navbar>My Projects</Navbar>
		<Container>
			<Card className='w-full max-w-sm'>
				<CardHeader>
					<CardTitle>Create new project</CardTitle>
					<CardDescription>
						Enter the details below to create new task
					</CardDescription>
				</CardHeader>
				<CardContent>
					<form>
						<div className='flex flex-col gap-5'>
							<div className='grid gap-2'>
								<Label htmlFor='project-name'>Name</Label>

								<Input
									id='project-name'
									type='text'
									placeholder='Enter the project name'
									required
								/>
							</div>
							<div className='grid gap-2'>
								<Label htmlFor='project-module-code'>Module code</Label>

								<Input
									id='project-module-code'
									type='text'
									placeholder='COMSCI3'
									required
								/>
							</div>
							{open && (
								<>
									{' '}
									<div className='grid gap-2'>
										<div className='flex items-center'>
											<Label htmlFor='task-description'>Description</Label>
										</div>
										<Textarea
											id='task-description'
											placeholder={'Enter the description'}
										/>
									</div>
									<div className='grid gap-2'>
										<div className='flex items-center'>
											<Label htmlFor='task-description'>Deadline date</Label>
										</div>
										<Input id='task-deadline' type='date' />
									</div>
									<div className='grid gap-2'>
										<Label htmlFor='time-to'>End Time</Label>
										<Input
											id='time-to'
											type='time'
											step='1'
											defaultValue='12:30:00'
											className='appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none'
										/>
									</div>
									{items.length ? (
										<>
											{' '}
											<div className='grid gap-2'>
												<div className='flex items-center'>
													<Label htmlFor='task-description'>Project</Label>
												</div>
												<Select items={items}>
													<SelectTrigger className='w-full max-w-48'>
														<SelectValue placeholder='Select a project' />
													</SelectTrigger>
													<SelectContent>
														<SelectGroup>
															<SelectLabel>Active PROJECTS</SelectLabel>
															{items.map((item) => (
																<SelectItem key={item.value} value={item.value}>
																	{item.label}
																</SelectItem>
															))}
														</SelectGroup>
													</SelectContent>
												</Select>
											</div>
											<div className='grid gap-2'>
												<div className='flex items-center'>
													<Label htmlFor='task-members'>Members</Label>
												</div>
												<Input
													id='task-members'
													placeholder={'Choose your team'}
												/>
											</div>
										</>
									) : (
										''
									)}
								</>
							)}
						</div>
					</form>
				</CardContent>
				<CardFooter className='flex-col gap-2'>
					<Button type='submit' className='w-full'>
						Add new task
					</Button>
					<Button
						onClick={() => setOpen(!open)}
						variant={'secondary'}
						className='w-full'
					>
						{open ? "Close" : "More options"}
					</Button>
				</CardFooter>
			</Card>
		</Container>
		</div>
	)
}
