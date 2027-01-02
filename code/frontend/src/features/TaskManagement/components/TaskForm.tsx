import { useForm } from '@tanstack/react-form'
import { format } from 'date-fns'
import { useState } from 'react'
import { Button } from '../../../components/ui/button.tsx'
import { CardContent, CardFooter } from '../../../components/ui/card.tsx'
import { Checkbox } from '../../../components/ui/checkbox.tsx'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from '../../../components/ui/combobox.tsx'
import { Field, FieldLabel } from '../../../components/ui/field.tsx'
import { Input } from '../../../components/ui/input.tsx'
import { Label } from '../../../components/ui/label.tsx'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select.tsx'
import { Slider } from '../../../components/ui/slider.tsx'
import { Textarea } from '../../../components/ui/textarea.tsx'
import { getDate } from '../../../shared/lib/getDate.ts'
import { FormContentsWrapper } from '../../../shared/ui/FormContentsWrapper.tsx'
import type { ProjectType, TaskType } from '../../Homepage'
import type { CreateTaskRequestData } from '../api/api.ts'
import { DEFAULT_DIFFICULTY, DIFFICULTIES } from '../constants/constants.ts'
import { formSchema } from '../schemas/formSchema.ts'

type Callback<T1> = (y: T1) => void

interface Props extends Partial<TaskType> {
  projects: ProjectType[]
  submit: Callback<CreateTaskRequestData | Partial<CreateTaskRequestData>>
  isLoading: boolean
  mode: 'edit' | 'create'
}

const toLabelValue = (projects: ProjectType[]) => {
  return projects.map((p) => ({ label: p.name, value: p.id }))
}

export const TaskForm = (p: Props) => {
  const [open, setOpen] = useState(!!p.id)
  const [checked, setChecked] = useState<boolean>(!!p.project_id)
  const [selected, setSelected] = useState<string | null>(p.project_id || null)
  const projects = toLabelValue(p.projects)
  const [difficulty, setDifficulty] = useState(
    DIFFICULTIES[p.difficulty ? p.difficulty - 1 : DEFAULT_DIFFICULTY]
  )

  const defaultValues = {
    name: p.name || '',
    description: p.description || null,
    time: p.deadline ? format(p.deadline, 'HH:mm:ss') : null,
    date: p.deadline ? format(p.deadline, 'yyyy-MM-dd') : null,
    project_id: selected,
    members: p.members ? p.members : null,
    difficulty: p.difficulty || null,
  }

  const form = useForm({
    defaultValues,
    onSubmit: (values) => {
      if (p.mode === 'edit') {
        const changes: Partial<typeof defaultValues> = {}
        Object.entries(defaultValues).forEach(function ([key, val]) {
          // @ts-ignore
          if (values.value[key] !== val) {
            // @ts-ignore
            changes[key] = val
          }
        })

        if (changes.date && changes.time) {
          const { date, time, ...rest } = changes
          const deadline = getDate(date, time)

          p.submit({ deadline, ...rest })
        } else if (changes.date) {
          const { date, ...rest } = changes
          const deadline = getDate(date, defaultValues.time)

          p.submit({ deadline, ...rest })
        } else if (changes.time) {
          if (defaultValues.date !== null) {
            const { time, ...rest } = changes
            const deadline = getDate(defaultValues.date, time)
            p.submit({ deadline, ...rest })
          }
        } else if (Object.keys(changes).length > 0) {
          p.submit(changes)
        }
      }

      if (p.mode === 'create') {
        const { date, time, ...rest } = values.value
        const deadline = getDate(date, time)

        p.submit({ deadline, ...rest })
      }
    },
    validators: {
      onSubmit: formSchema,
    },
  })

  return (
    <>
      <CardContent>
        <form
          id={'task-creation-form'}
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit().then()
          }}
        >
          <FormContentsWrapper>
            {projects.length ? (
              <Field orientation='horizontal'>
                <Checkbox
                  id='project-task-checkbox'
                  name='project-task-checkbox'
                  checked={checked}
                  onCheckedChange={setChecked}
                />
                <FieldLabel
                  htmlFor='project-task-checkbox'
                  className='font-normal'
                >
                  Project task
                </FieldLabel>
              </Field>
            ) : (
              ''
            )}
            <div className='grid gap-2'>
              <Label htmlFor='task-name'>Name</Label>
              <form.Field name={'name'}>
                {(field) => (
                  <Input
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    id='task-name'
                    type='text'
                    placeholder='Enter the task'
                    required
                  />
                )}
              </form.Field>
            </div>
            {checked && projects.length ? (
              <div className='grid gap-2'>
                <div className='flex items-center'>
                  <Label htmlFor='task-project'>Project</Label>
                </div>

                <form.Field name={'project_id'}>
                  {(field) => (
                    <Select
                      id={'task-project'}
                      items={projects}
                      value={field.state.value}
                      onValueChange={(v) => {
                        setSelected(v)
                        field.handleChange(v)
                      }}
                    >
                      <SelectTrigger className='w-full max-w-48'>
                        <SelectValue placeholder='Select a project' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Active Projects</SelectLabel>
                          <SelectItem value={null}>Select project</SelectItem>
                          {projects.map((item) => (
                            <SelectItem
                              key={`task-select-${item.value}`}
                              value={item.value}
                            >
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  )}
                </form.Field>
              </div>
            ) : (
              ''
            )}
            {checked || open ? (
              <>
                <div className='grid gap-2'>
                  <div className='flex items-center'>
                    <Label htmlFor='task-deadline-date'>Deadline date</Label>
                  </div>
                  <form.Field name={'date'}>
                    {(field) => (
                      <Input
                        id='task-deadline-date'
                        type='date'
                        required={checked}
                        value={
                          field.state.value || format(new Date(), 'yyyy-MM-dd')
                        }
                        onChange={(e) =>
                          field.handleChange(
                            format(new Date(e.target.value), 'yyyy-MM-dd')
                          )
                        }
                      />
                    )}
                  </form.Field>
                </div>
                <div className='grid gap-2'>
                  <Label htmlFor='deadline-time'>Deadline time</Label>
                  <form.Field name={'time'}>
                    {(field) => (
                      <Input
                        id='deadline-time'
                        value={field.state.value || '23:59:59'}
                        onChange={(e) => field.handleChange(e.target.value)}
                        type='time'
                        step='1'
                        required={checked}
                        className='appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none'
                      />
                    )}
                  </form.Field>
                </div>
              </>
            ) : (
              ''
            )}
            {checked ? (
              <form.Field name={'difficulty'}>
                {(field) => (
                  <div className='grid w-full gap-3'>
                    <Label htmlFor='difficulty-slider'>{difficulty}</Label>
                    <Slider
                      id='difficulty-slider'
                      value={field.state.value || DEFAULT_DIFFICULTY}
                      onValueChange={(value: number) => {
                        field.handleChange(value)
                        setDifficulty(DIFFICULTIES[value - 1])
                      }}
                      min={1}
                      max={10}
                      step={1}
                    />
                  </div>
                )}
              </form.Field>
            ) : (
              ''
            )}
            {selected && checked ? (
              <div className='grid gap-2'>
                <div className='flex items-center'>
                  <Label htmlFor='task-members'>Assignees</Label>
                </div>
                <form.Field name={'members'}>
                  {(field) => (
                    <Combobox
                      multiple
                      autoHighlight
                      value={field.state.value || []}
                      onValueChange={(value) => field.handleChange(value)}
                      items={p.projects[0].members.map((member) => member.name)}
                    >
                      <ComboboxChips className='w-full max-w-xs'>
                        <ComboboxValue>
                          {(values) => (
                            <>
                              {values.map((value: string) => (
                                <ComboboxChip key={value}>{value}</ComboboxChip>
                              ))}
                              <ComboboxChipsInput />
                            </>
                          )}
                        </ComboboxValue>
                      </ComboboxChips>
                      <ComboboxContent>
                        <ComboboxEmpty>No items found.</ComboboxEmpty>
                        <ComboboxList>
                          {(item) => (
                            <ComboboxItem key={item} value={item}>
                              {item}
                            </ComboboxItem>
                          )}
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                  )}
                </form.Field>
              </div>
            ) : (
              ''
            )}
            {checked || open ? (
              <>
                <div className='grid gap-2'>
                  <div className='flex items-center'>
                    <Label htmlFor='task-description'>Description</Label>
                  </div>
                  <form.Field name={'description'}>
                    {(field) => (
                      <Textarea
                        value={field.state.value || ''}
                        onChange={(e) => field.handleChange(e.target.value)}
                        id='task-description'
                        placeholder={'Enter the description'}
                      />
                    )}
                  </form.Field>
                </div>
              </>
            ) : (
              ''
            )}
          </FormContentsWrapper>
        </form>
      </CardContent>
      <CardFooter className='flex-col gap-2'>
        <Button
          form={'task-creation-form'}
          type='submit'
          disabled={p.isLoading}
          className='w-full'
        >
          {p.name ? 'Save changes' : 'Add new task'}
        </Button>
        <Button
          onClick={() => setOpen(!open)}
          variant={'secondary'}
          className='w-full'
        >
          {checked || open ? 'Close' : 'More options'}
        </Button>
        {p.mode == 'edit' ? (
          <Button variant={'destructive'} className={'w-full'}>
            Delete task
          </Button>
        ) : (
          ''
        )}
      </CardFooter>
    </>
  )
}
