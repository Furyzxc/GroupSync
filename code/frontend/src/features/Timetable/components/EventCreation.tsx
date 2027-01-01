import { Container } from '../../../shared/ui/Container.tsx'
import { useAddEventMutation } from '../api/api.ts'
import { EditFormAndDisplay } from './EditFormAndDisplay.tsx'

export const EventCreation = () => {
	const { isPending } = useAddEventMutation()
	return (
		<Container>
			<EditFormAndDisplay
				submit={() => ({})}
				isLoading={isPending}
				mode={'edit'}
			/>
		</Container>
	)
}
