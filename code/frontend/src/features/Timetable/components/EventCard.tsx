import { cx } from 'class-variance-authority'
import { add, format } from 'date-fns'
import {
  MapPin,
  Pencil,
  TextAlignStart,
  Trash,
  UserRound,
  X,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '../../../components/ui/button.tsx'
import { useDeleteEventMutation, type IEvent } from '../api/api.ts'

interface Props {
  startEdit: () => void
  close: () => void
  e: IEvent
}

// Card that displays information about event

export const EventCard = ({ e, startEdit, close }: Props) => {
  const { mutate, isPending } = useDeleteEventMutation(e.id)

  return (
    <div className={'flex flex-col'}>
      <div className={'flex flex-row justify-end gap-2'}>
        <div className={'flex flex-row'}>
          <Button variant={'ghost'} size={'icon'} onClick={startEdit}>
            <Pencil />
          </Button>
          <Button disabled={isPending} onClick={() => mutate()} variant={'ghost'} size={'icon'}>
            <Trash />
          </Button>
        </div>
        <Button onClick={close} variant={'ghost'} size={'icon'}>
          <X />
        </Button>
      </div>
      <div className={"flex flex-col gap-2"}>
      <div className={'flex flex-row gap-5 pl-2'}>
        <div
          className={cx(
            'mt-2 rounded-xs w-3 h-3 min-w-3',
            e.type == 'college'
              ? 'bg-sky-700'
              : e.type == 'meeting'
                ? 'bg-indigo-700'
                : 'bg-amber-700'
          )}
        />
        <div>
          <div className={'font-bold text-xl'}>{e.name}</div>
          <div>
            <div>{format(e.date, 'EEEE, dd MMMM y')}</div>
            <div>
              {format(e.date, 'HH:mm') +
                ' - ' +
                format(add(e.date, { minutes: e.duration }), 'HH:mm')}
            </div>
          </div>
        </div>
      </div>
      {e.location ? (
        <Wrapper>
          <MapPin />
          <div>{e.location}</div>
        </Wrapper>
      ) : (
        ''
      )}
      <Wrapper>
        <TextAlignStart />
        <div>{e.type[0].toUpperCase() + e.type.slice(1)}</div>
      </Wrapper>
      <Wrapper>
        <UserRound />
        <div>{e.online ? 'Online' : 'In person'}</div>
      </Wrapper>
      <Wrapper>
        <div className={'pl-10'}>{e.description}</div>
      </Wrapper>
    </div>
    </div>
  )
}

interface WrapperProps {
  children: ReactNode
}

const Wrapper = ({ children }: WrapperProps) => {
  return <div className={'flex flex-row gap-4 items-center'}>{children}</div>
}
