import { useForm } from '@tanstack/react-form'
import { Button } from '../../../components/ui/button.tsx'
import {
	DrawerContent,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
} from '../../../components/ui/drawer.tsx'
import { Input } from '../../../components/ui/input.tsx'
import { Label } from '../../../components/ui/label.tsx'
import type { TableEvent } from '../lib/utilis.ts'
import { format } from 'date-fns'
import { Textarea } from '../../../components/ui/textarea.tsx'

export const EventEditing = (e: TableEvent) => {
	const form = useForm({
		defaultValues: {
			name: e.name || '',
			description: e.description || null,
			date: e.startTime ? format(e.startTime, 'yyyy-MM-dd') : null,
			time: e.startTime ? format(e.startTime, 'HH:mm') : null,
			type: e.type == 'placeholder' ? null : e.type,
			duration: e.duration,
			location: e.location,
			building_name: e.building_name,
		},
	})

	return (
		<DrawerContent>
			<DrawerHeader>
				<DrawerTitle>Edit your event</DrawerTitle>
			</DrawerHeader>
			<div className={'pl-4 pr-4 flex flex-col gap-4'}>
				<div className={'flex flex-col gap-2'}>
					<Label htmlFor={'event-name'}>Name</Label>
					<form.Field name={'name'}>
						{(field) => (
							<Input
								required
								name={'event-name'}
								id={'event-name'}
								value={field.state.value}
								onChange={(e) => field.handleChange(e.target.value)}
								placeholder={'Enter event name'}
							/>
						)}
					</form.Field>
				</div>
				<div className={'flex flex-col gap-2'}>
					<Label htmlFor={'event-description'}>Description</Label>
					<form.Field name={'description'}>
						{(field) => (
							<Textarea
								name={'event-description'}
								id={'event-description'}
								value={field.state.value || ""}
								onChange={(e) => field.handleChange(e.target.value)}
								placeholder={'Enter description'}
							/>
						)}
					</form.Field>
				</div>
				<div className={'flex flex-col gap-2'}>
					<Label htmlFor={'event-date'}>Date</Label>
					<form.Field name={'date'}>
						{(field) => (
							<Input
								required
								type={'date'}
								name={'event-date'}
								id={'event-date'}
								value={field.state.value || format(new Date(), 'yyyy-MM-dd')}
								onChange={(e) =>
									field.handleChange(
										format(new Date(e.target.value), 'yyyy-MM-dd')
									)
								}
							/>
						)}
					</form.Field>
				</div>
				<div className={'flex flex-col gap-2'}>
					<Label htmlFor={'event-time'}>Time</Label>
					<form.Field name={'time'}>
						{(field) => (
							<Input
								required
								type={'time'}
								name={'event-time'}
								id={'event-time'}
								value={field.state.value || "12:00"}
								onChange={(e) => field.handleChange(e.target.value)}
							/>
						)}
					</form.Field>
				</div>
				<div className={'flex flex-col gap-2'}>
					<Label htmlFor={'event-duration'}>Duration</Label>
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
				</div>
				<div className={'flex flex-col gap-2'}>
					<Label htmlFor={'event-location'}>Location</Label>
					<form.Field name={'location'}>
						{(field) => (
							<Input
								name={'event-location'}
								id={'event-location'}
								placeholder="Enter location"
								value={field.state.value || ""}
								onChange={(e) => field.handleChange(e.target.value)}
							/>
						)}
					</form.Field>
				</div>
				<div className={'flex flex-col gap-2'}>
					<Label htmlFor={'event-building'}>Building</Label>
					<form.Field name={'building_name'}>
						{(field) => (
							<Input
								name={'event-building'}
								id={'event-building'}
								placeholder="Enter building"
								value={field.state.value || ""}
								onChange={(e) => field.handleChange(e.target.value)}
							/>
						)}
					</form.Field>
				</div>
			</div>
			<DrawerFooter>
				<Button>Save</Button>
				<Button variant={'destructive'}>Cancel</Button>
			</DrawerFooter>
		</DrawerContent>
	)
}
