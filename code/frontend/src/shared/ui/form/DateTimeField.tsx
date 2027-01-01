import { format } from 'date-fns'
import type { ZodError } from 'zod'
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '../../../components/ui/field.tsx'
import { Input } from '../../../components/ui/input.tsx'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select.tsx'
import {
  DAY_END_HOUR,
  DAY_START_HOUR,
} from '../../../features/Timetable/constants/consts.ts'
import { useFieldContext } from '../../hooks/useFieldContext.ts'
import type { TDateTimeISO } from '../../types/date.ts'

export const DateTimeField = () => {
  const field = useFieldContext<TDateTimeISO>()

  return (
    <FieldGroup className='grid grid-cols-3'>
      <Field className={'col-span-2'}>
        <FieldLabel>Date</FieldLabel>
        <Input
          type={'date'}
          value={format(field.state.value, 'y-MM-dd')}
          onChange={(e) => {
            const [day, month, year] = format(e.target.value, 'dd/MM/y')
              .split('/')
              .map((v) => Number(v))
            const [hour, minute] = format(field.state.value, 'H:m')
              .split(':')
              .map((v) => Number(v))
            field.handleChange(
              new Date(
                year,
                month,
                day,
                hour,
                minute,
                0
              ).toISOString() as TDateTimeISO
            )
          }}
        />
      </Field>
      <Field>
        <FieldLabel>Time</FieldLabel>
        <Select
          value={format(field.state.value, 'HH:mm')}
          onValueChange={(value) => {
            const [day, month, year] = format(field.state.value, 'dd/MM/y')
              .split('/')
              .map((v) => Number(v))

            if (value == null) {
              return
            }

            const [hour, minute] = value.split(':').map((v) => Number(v))
            field.handleChange(
              new Date(
                year,
                month - 1,
                day,
                hour,
                minute,
                0
              ).toISOString() as TDateTimeISO
            )
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Select time</SelectLabel>
              {Array.from({ length: DAY_END_HOUR - DAY_START_HOUR + 1 }).map(
                (_, i) => (
                  <SelectItem value={i + DAY_START_HOUR + ':00'}>
                    {i + DAY_START_HOUR}:00
                  </SelectItem>
                )
              )}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
      {!field.state.meta.isValid && (
        <FieldDescription className='flex flex-col'>
          {field.state.meta.errors.map((e: ZodError) => (
            <span>{e.message}</span>
          ))}
        </FieldDescription>
      )}
    </FieldGroup>
  )
}
