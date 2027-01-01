import {
  Field,
  FieldDescription,
  FieldLabel,
} from '../../../components/ui/field.tsx'
import { Input } from '../../../components/ui/input.tsx';
import { useFieldContext } from '../../hooks/useFieldContext.ts';
import type { ZodError } from 'zod'


interface Props {
	name: string
	label: string
	placeholder: string
  required?: boolean
}

export const TextField = ({name,  label, placeholder, required }: Props) => {
	const field = useFieldContext<string>()
	return (
		<Field>
			<FieldLabel htmlFor={name}>{label}</FieldLabel>
			<Input
				required={required}
        id={name}
				name={name}
				value={field.state.value}
				onChange={(e) => field.handleChange(e.target.value)}
				onBlur={field.handleBlur}
				placeholder={placeholder}
			/>
      {!field.state.meta.isValid && (<FieldDescription className="flex flex-col">
          {field.state.meta.errors.map((e: ZodError) => <span>{e.message}</span>)}
        </FieldDescription>
      )}
		</Field>
	)
}
