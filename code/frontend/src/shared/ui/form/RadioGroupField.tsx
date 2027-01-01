import { Label } from '../../../components/ui/label.tsx'
import {
	RadioGroup,
	RadioGroupItem,
} from '../../../components/ui/radio-group.tsx'
import type { EventType } from '../../../features/Timetable/api/api.ts'
import { useFieldContext } from '../../hooks/useFieldContext.ts'

interface Props {
	items: {
		value: string
		label: string
	}[]
}

export const RadioGroupField = ({ items }: Props) => {
	const field = useFieldContext()

	return (
		<RadioGroup
			className={"flex"}
			value={field.state.value}
			onValueChange={(value: EventType) => {
				field.handleChange(value)
			}}
		>
			{items.map(({ value, label }) => (
				<div className='flex items-center gap-2' key={"radio-" + value}>
					<RadioGroupItem value={value} id={label} />
					<Label htmlFor={label}>{label}</Label>
				</div>
			))}
		</RadioGroup>
	)
}
