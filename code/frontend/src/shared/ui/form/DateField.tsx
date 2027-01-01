import { format } from 'date-fns'
import { Field, FieldLabel } from '../../../components/ui/field.tsx'
import { Input } from '../../../components/ui/input.tsx'
import { useFieldContext } from '../../hooks/useFieldContext.ts'

interface Props {
	name: string
}

export const DateField = ({name}: Props) => {
	const field = useFieldContext<string>()

	return (
		<Field>
			<FieldLabel htmlFor={name}>Date</FieldLabel>
					<Input
						required
						type={'date'}
            id={name}
						name={name}
						value={field.state.value}
						onChange={(e) =>
							field.handleChange(format(new Date(e.target.value), 'yyyy-MM-dd'))
						}
						onBlur={field.handleBlur}
					/>
		</Field>
	)
}
