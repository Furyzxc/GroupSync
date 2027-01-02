import { cx } from 'class-variance-authority';
import { add, format } from 'date-fns';
import { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../../../components/ui/popover.tsx';
import type { TableEvent } from '../lib/utilis.ts';
import { EventCard } from './EventCard.tsx';
import { EventCreation } from './EventCreation.tsx';
import { EventEditing } from './EventEditing.tsx';


// Cell that represents 1 event in the timetable
export const EventCell = ({ name, type, ...e }: TableEvent) => {
  // for controlling popovers
  const [open, setOpen] = useState(false)
  const [open2, setOpen2] = useState(false)
  // for switching from card info to editing the card info
  const [isEdit, setIsEdit] = useState(false)

  // if this cell has no event then display available
  if (!name || type == 'placeholder')
    return (
      <Popover open={open2} onOpenChange={setOpen2}>
        <PopoverTrigger
          className={
            'bg-green-100 h-16 rounded-xl flex items-center justify-around font-semibold cursor-pointer w-full'
          }
        >
          Available
        </PopoverTrigger>
        <PopoverContent>
          <EventCreation close={() => setOpen2(false)} e={{ date: e.date }} />
        </PopoverContent>
      </Popover>
    )

  // if cell has event than display it
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={cx(
          'bg-green-100 h-16 cursor-pointer rounded-xl flex flex-col gap-3 p-2 justify-around w-full',
          type == 'college'
            ? 'bg-sky-100 text-sky-900'
            : type == 'meeting'
              ? 'bg-indigo-50 text-indigo-900'
              : 'bg-rose-100 text-amber-900'
        )}
      >
        <span className={'font-semibold truncate'}>{name}</span>
        <span className={'font-normal grid grid-cols-2 gap-1 justify-center'}>
          <span className={'truncate text-end'}>
            {e.location
              ? e.location[0].toUpperCase() + e.location.slice(1)
              : type[0].toUpperCase() + type.slice(1)}{' '}
            •
          </span>
          <span className={'text-start'}>
            {format(e.date, 'HH:00')}-
            {format(add(e.date, { minutes: e.duration }), 'HH:00')}
          </span>
        </span>
      </PopoverTrigger>
      <PopoverContent align={'center'}>
        {isEdit ? (
          <EventEditing
            close={() => {
              setOpen(false)
              setIsEdit(false)
            }}
            e={{ ...e, name, type }}
          />
        ) : (
          <EventCard
            close={() => setOpen(false)}
            startEdit={() => setIsEdit(true)}
            e={{ ...e, type, name }}
          />
        )}
      </PopoverContent>
    </Popover>
  )
}
