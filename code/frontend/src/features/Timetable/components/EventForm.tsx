import { useForm } from '@tanstack/react-form';
import { format } from 'date-fns';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '../../../components/ui/button.tsx';
import { DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle } from '../../../components/ui/drawer.tsx';
import { Field, FieldLabel } from '../../../components/ui/field.tsx';
import { Input } from '../../../components/ui/input.tsx';
import { Label } from '../../../components/ui/label.tsx';
import { RadioGroup, RadioGroupItem } from '../../../components/ui/radio-group.tsx';
import { Textarea } from '../../../components/ui/textarea.tsx';
import { getDate } from '../../../shared/lib/getDate.ts'
import { useAddEventMutation, type EventType } from '../api/api.ts'
import type { TableEvent } from '../lib/utilis.ts';
import { eventSchema } from '../schemas/schemas.ts';


export const EventForm = (e: TableEvent) => {
	const { mutate } = useAddEventMutation()
	const form = useForm({
		defaultValues: {
			name: e.name || '',
			description: e.description || null,
			date:  format(e.date ? e.date : new Date(), 'yyyy-MM-dd'),
			time: e.date ? format(e.date, 'HH:mm') : '12:00',
			type: e.type == 'placeholder' ? 'personal' : e.type,
			duration: e.duration,
			location: e.location,
			building_name: e.building_name,
		},
		onSubmit: ({ value }) => {
			const { date, time, ...rest } = value
			const eventDate = getDate(date, time)
			console.log(date, time)
			if (eventDate) mutate({ date: eventDate, ...rest })
		},
		validators: { onSubmit: eventSchema },
	})
	return (
		<FormWrapper type={e.type}>
			<form
				onSubmit={(e) => {
					e.preventDefault()
					form.handleSubmit().then()
				}}
				id={'event-form'}
				className={'pl-4 pr-4 flex flex-col gap-4'}
			>
				<Field>
					<form.Field name={'type'}>
						{(field) => (
							<RadioGroup
								className={'flex flex-row'}
								value={field.state.value}
								onValueChange={(value: 'college' | 'personal') =>
									field.handleChange(value)
								}
							>
								<div className='flex items-center gap-3'>
									<RadioGroupItem value='personal' id='option-one' />
									<Label htmlFor='option-one'>Personal</Label>
								</div>
								<div className='flex items-center gap-3'>
									<RadioGroupItem value='college' id='option-two' />
									<Label htmlFor='option-two'>College</Label>
								</div>
								<div className='flex items-center gap-3'>
									<RadioGroupItem value='meeting' id='option-three' />
									<Label htmlFor='option-three'>Meeting</Label>
								</div>
							</RadioGroup>
						)}
					</form.Field>
				</Field>
				<Field>
					<FieldLabel htmlFor={'event-name'}>Name</FieldLabel>
					<form.Field name={'name'}>
						{(field) => (
							<Input
								required
								name={'event-name'}
								id={'event-name'}
								value={field.state.value || ''}
								onChange={(e) => field.handleChange(e.target.value)}
								placeholder={'Enter event name'}
							/>
						)}
					</form.Field>
				</Field>
				<Field>
					<FieldLabel htmlFor={'event-description'}>Description</FieldLabel>
					<form.Field name={'description'}>
						{(field) => (
							<Textarea
								name={'event-description'}
								id={'event-description'}
								value={field.state.value || ''}
								onChange={(e) => field.handleChange(e.target.value)}
								placeholder={'Enter description'}
							/>
						)}
					</form.Field>
				</Field>
				<Field>
					<FieldLabel htmlFor={'event-date'}>Date</FieldLabel>
					<form.Field name={'date'}>
						{(field) => (
							<Input
								required
								type={'date'}
								name={'event-date'}
								id={'event-date'}
								value={field.state.value}
								onChange={(e) =>
									field.handleChange(
										format(new Date(e.target.value), 'yyyy-MM-dd')
									)
								}
							/>
						)}
					</form.Field>
				</Field>
				<Field>
					<FieldLabel htmlFor={'event-time'}>Time</FieldLabel>
					<form.Field name={'time'}>
						{(field) => (
							<Input
								required
								type={'time'}
								step={60 * 30}
								name={'event-time'}
								id={'event-time'}
								value={field.state.value}
								onChange={(e) => field.handleChange(e.target.value)}
							/>
						)}
					</form.Field>
				</Field>
				<Field>
					<FieldLabel htmlFor={'event-duration'}>Duration</FieldLabel>
					<form.Field name={'duration'}>
						{(field) => (
							<Input
								required
								name={'event-duration'}
								id={'event-duration'}
								type={'number'}
								min={30}
								max={180}
								value={field.state.value || 60}
								onChange={(e) => field.handleChange(Number(e.target.value))}
							/>
						)}
					</form.Field>
				</Field>
				<Field>
					<FieldLabel htmlFor={'event-location'}>Location</FieldLabel>
					<form.Field name={'location'}>
						{(field) => (
							<Input
								name={'event-location'}
								id={'event-location'}
								placeholder='Enter location'
								value={field.state.value || ''}
								onChange={(e) => field.handleChange(e.target.value)}
							/>
						)}
					</form.Field>
				</Field>
				<Field>
					<FieldLabel htmlFor={'event-building'}>Building</FieldLabel>
					<form.Field name={'building_name'}>
						{(field) => (
							<Input
								name={'event-building'}
								id={'event-building'}
								placeholder='Enter building'
								value={field.state.value || ''}
								onChange={(e) => field.handleChange(e.target.value)}
							/>
						)}
					</form.Field>
				</Field>
			</form>
			<DrawerFooter>
				<DrawerClose render={<Button form={'event-form'} type={'submit'} />}>
					Save
				</DrawerClose>
				<DrawerClose render={<Button variant={'destructive'} />}>
					Cancel
				</DrawerClose>
			</DrawerFooter>
		</FormWrapper>
	)
}

function FormWrapper({ children, type }: { children: ReactNode , type: EventType | "placeholder"}) {
	return (
		<DrawerContent>
			<DrawerHeader>
				<div className={'flex flex-row justify-between items-center'}>
					<DrawerTitle>
						{type == 'placeholder' ? 'Add new event' : 'Edit your event'}
					</DrawerTitle>
					<DrawerClose render={<Button variant={'ghost'} size={'icon'} />}>
						<X />
					</DrawerClose>
				</div>
			</DrawerHeader>
			{children}
		</DrawerContent>
	)
}
