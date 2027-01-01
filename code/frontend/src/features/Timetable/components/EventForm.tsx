import { useId, useState } from 'react'
import { Button } from '../../../components/ui/button.tsx'
import { CardContent, CardFooter } from '../../../components/ui/card.tsx'
import { useAppForm } from '../../../shared/hooks/useAppForm.ts'
import { FormContentsWrapper } from '../../../shared/ui/FormContentsWrapper.tsx'
import { type EventType } from '../api/api.ts'
import { getDefaultValues } from '../lib/getDefaultValues.ts'
import type { TableEvent } from '../lib/utilis.ts'
import { eventSchema } from '../schemas/schemas.ts'

interface Props {
  e: Partial<TableEvent>
  submit: () => void
  isLoading: boolean
}

const RADIO_TYPES = [
  {
    value: 'personal',
    label: 'Personal',
  },
  {
    value: 'college',
    label: 'College',
  },
  {
    value: 'meeting',
    label: 'Meeting',
  },
]

export const EventForm = ({ e, isLoading }: Props) => {
  const [open, setOpen] = useState(false)

  const [type, setType] = useState<EventType>(
    !e.type || e.type == 'placeholder' ? 'personal' : e.type
  )

  const form = useAppForm({
    defaultValues: getDefaultValues({ ...e, type: type }),
    onSubmit: (values) => {
      console.log(values)
    },
    validators: { onSubmit: eventSchema, onBlur: eventSchema },
  })

  const id = useId()

  return (
    <form.AppForm>
      <CardContent>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit().then()
          }}
          id={id}
        >
          <FormContentsWrapper>
            <form.AppField
              name={'type'}
              validators={{ onChange: ({ value }) => setType(value) }}
              children={(field) => (
                <field.RadioGroupField items={RADIO_TYPES} />
              )}
            />

            {type == 'meeting' ? (
              <form.AppField
                name={'online'}
                children={(field) => (
                  <field.CheckboxField
                    name={'event-meeting-checkbox'}
                    label={'Online'}
                  />
                )}
              />
            ) : (
              ''
            )}
            <form.AppField
              name={'name'}
              children={(field) => (
                <field.TextField
                  name={'event-name'}
                  label={'Name'}
                  placeholder={'Enter name'}
                />
              )}
            />

            <form.AppField
              name={'date'}
              children={(field) => <field.DateTimeField />}
            />
            <form.AppField
              name={'duration'}
              children={(field) => (
                <field.NumberField
                  name={'Duration'}
                  min={30}
                  max={180}
                  step={30}
                />
              )}
            />
            {open ? (
              <>
                <form.AppField
                  name={'description'}
                  children={(field) => (
                    <field.TextareaField
                      name={'event-description'}
                      label={'Description'}
                      placeholder={'Enter description'}
                    />
                  )}
                />
                <form.AppField
                  name={'location'}
                  children={(field) => (
                    <field.TextField
                      name={'event-name'}
                      label={'Location'}
                      placeholder={'Enter location'}
                    />
                  )}
                />
                <form.AppField
                  name={'building_name'}
                  children={(field) => (
                    <field.TextField
                      name={'event-building'}
                      label={'Building'}
                      placeholder={'Enter building name'}
                    />
                  )}
                />
              </>
            ) : (
              ''
            )}
          </FormContentsWrapper>
        </form>
      </CardContent>
      <CardFooter className='flex flex-col gap-2'>
        <form.SubscribeButton label={'Save'} isLoading={isLoading} form={id} />
        <Button
          className={'w-full'}
          variant={'secondary'}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? 'Less options' : 'More options'}
        </Button>
      </CardFooter>
    </form.AppForm>
  )
}
