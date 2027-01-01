import { cx } from 'class-variance-authority'
import { add, format } from 'date-fns'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../../../components/ui/popover.tsx'
import type { TableEvent } from '../lib/utilis.ts'
import { EventForm } from './EventForm.tsx'
import { EventCard } from "./EventCard.tsx";
import {useState} from "react";
import { EventCreation } from './EventCreation.tsx'

export const EventCell = ({name, type, ...e}: TableEvent) => {
  // for switching from card info to editing the card info
  const [isEdit, setIsEdit] = useState(false)

	if (!name || type == "placeholder")
    return (
      <Popover>
        <PopoverTrigger
          className={
            'bg-green-100 h-16 rounded-xl flex items-center justify-around font-semibold cursor-pointer w-full'
          }
        >
          Available
        </PopoverTrigger>
        <PopoverContent>
          <EventCreation e={{date: e.date}}/>
        </PopoverContent>
      </Popover>
    )


  return (
    <Popover>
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
        <span className={'font-normal truncate'}>
          {e.location
            ? e.location[0].toUpperCase() + e.location.slice(1)
            : type[0].toUpperCase() + type.slice(1)}{' '}
          • {format(e.date, 'HH:00')}-
          {format(add(e.date, { minutes: e.duration }), 'HH:00')}
        </span>
      </PopoverTrigger>
      <PopoverContent>
		  {isEdit ?<EventForm e={e} submit={() => {}} isLoading={false} /> : <EventCard startEdit={() => setIsEdit(true)} e={{...e, type, name}} />}
      </PopoverContent>
    </Popover>
  )
}
