import { Field, FieldDescription, FieldLabel } from '../../../components/ui/field.tsx'
import { Input } from '../../../components/ui/input.tsx'
import { useFieldContext } from '../../hooks/useFieldContext.ts'
import type {ZodError} from "zod";

interface Props {
	name: string
	min: number
	max: number
	step: number
}

export const NumberField = ({ name, min, max, step }: Props) => {
	const field = useFieldContext<number>()
	return (
		<Field>
			<FieldLabel htmlFor={name}>Duration</FieldLabel>
			<Input
				required
				name={name}
        id={name}
				type={'number'}
				min={min}
				max={max}
				step={step}
				value={field.state.value}
				onChange={(e) => field.handleChange(Number(e.target.value))}
				onBlur={field.handleBlur}
			/>
			{!field.state.meta.isValid && (<FieldDescription className="flex flex-col">
					{field.state.meta.errors.map((e: ZodError) => <span>{e.message}</span>)}
				</FieldDescription>
			)}
		</Field>
	)
}
