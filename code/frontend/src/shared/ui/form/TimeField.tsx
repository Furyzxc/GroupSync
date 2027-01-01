import {
  Field,
  FieldDescription,
  FieldLabel,
} from '../../../components/ui/field.tsx'
import { Input } from '../../../components/ui/input.tsx';
import { useFieldContext } from '../../hooks/useFieldContext.ts';
import type { ZodError } from 'zod'


export const TimeField = () => {
	const field = useFieldContext<string>()
	return (
		<Field>
			<FieldLabel htmlFor={'event-time'}>Time</FieldLabel>
			<Input
				required
				type={'time'}
				step={60 * 30}
				name={'event-time'}
				id={'event-time'}
				value={field.state.value}
				onChange={(e) => field.handleChange(e.target.value)}
				onBlur={field.handleBlur}
			/>
      {!field.state.meta.isValid && (<FieldDescription className="flex flex-col">
          {field.state.meta.errors.map((e: ZodError) => <span>{e.message}</span>)}
        </FieldDescription>
      )}
		</Field>
	)
}
