import { Checkbox } from '../../../components/ui/checkbox.tsx'
import { Label } from '../../../components/ui/label.tsx'
import { Field } from '../../../components/ui/field.tsx'
import { useFieldContext } from '../../hooks/useFieldContext.ts'

interface Props {
	label: string
	name: string
}

export const CheckboxField = ({label, name}: Props) => {
	const field = useFieldContext<boolean>()
	return <Field orientation={'horizontal'}>
		<Checkbox
			checked={field.state.value}
			onCheckedChange={(e) => field.handleChange(e)}
			id={`event-meeting-checkbox`}
			name={name}
		/>
		<Label htmlFor={name}>{label}</Label>
	</Field>
}
