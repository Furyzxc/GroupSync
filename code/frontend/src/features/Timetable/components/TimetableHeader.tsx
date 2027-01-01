import { Link, useNavigate } from '@tanstack/react-router'
import { add, format, getDaysInMonth } from 'date-fns'
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  PlusIcon,
} from 'lucide-react'
import { type Dispatch, type SetStateAction } from 'react'
import { Badge } from '../../../components/ui/badge.tsx'
import { Button } from '../../../components/ui/button.tsx'
import { Card } from '../../../components/ui/card.tsx'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select.tsx'
import type { ViewType } from '../api/api.ts'

interface Props {
  startDate: Date
  view: ViewType
  setView: Dispatch<SetStateAction<ViewType>>
  module_code: string
  setDate: Dispatch<SetStateAction<Date>>
}

const TIMETABLE_TYPE = {
  day: 'Daily',
  week: 'Weekly',
  month: 'Monthly',
}

export const TimetableHeader = ({
  module_code,
  view,
  startDate,
  setDate,
  setView,
}: Props) => {
  const navigate = useNavigate()
  const days =
    view == 'day' ? 1 : view == 'week' ? 7 : getDaysInMonth(startDate)

  const addDays = (d: number) => {
    const newDate = add(startDate, { days: d })
    navigate({
      from: '/timetable',
      search: (prev) => ({ ...prev, date: newDate }),
    })
    setDate(newDate)
  }

  const handleChange = (e: ViewType) => {
    navigate({
      from: '/timetable',
      search: (prev) => ({ ...prev, view: e }),
    })
    setView(e)
  }

  return (
    <div className={'flex flex-col gap-4'}>
      <div className={'flex flex-row justify-between items-center'}>
        <div className={'flex flex-col'}>
          <div className={'font-semibold text-2xl'}>
            {TIMETABLE_TYPE[view]} timetable
          </div>
          <div className={'text-slate-500 text-sm flex-nowrap flex gap-1'}>
            <span>
              {view == 'day'
                ? format(startDate, 'dd MMMM y')
                : view == 'week'
                  ? 'Week of ' + format(startDate, 'dd MMMM y')
                  : format(startDate, 'MMMM y')}
            </span>
            <span className={'hidden md:flex gap-1'}>
              • Programme
              <span className={'font-medium text-black'}>{module_code}</span>
            </span>
          </div>
        </div>
        <div className={'flex flex-row gap-2 items-center'}>
          <Badge className={'hidden sm:flex'}>
            <GraduationCap data-icon='inline-start' />
            Code: {module_code}
          </Badge>
          <Button
            nativeButton={false}
            render={<Link to={'/timetable/create'} />}
          >
            <PlusIcon /> Add entry
          </Button>
        </div>
      </div>
      <Card className='flex flex-row justify-between h-8.5 items-center pl-3 pr-3'>
        <div className={'flex flex-row gap-4'}>
          <div className={'flex flex-row gap-2'}>
            <Button
              size={'icon'}
              variant={'ghost'}
              onClick={() => addDays(-days)}
            >
              <ChevronLeft />
            </Button>
            <Button
              size={'icon'}
              variant={'ghost'}
              onClick={() => addDays(days)}
            >
              <ChevronRight />
            </Button>
          </div>
          <div>
            <Select value={view} onValueChange={(e) => e && handleChange(e)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value={'day'}>Day</SelectItem>
                  <SelectItem value={'week'}>Week</SelectItem>
                  <SelectItem value={'month'}>Month</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div className='flex-row gap-6 hidden lg:flex'>
            <div className='flex flex-row items-center gap-2'>
              <div className={'rounded-full w-3 h-3 bg-sky-600'} />
              <div className={'text-xs font-medium'}>University lectures</div>
            </div>
            <div className='flex flex-row items-center gap-2'>
              <div className={'rounded-full w-3 h-3 bg-indigo-600'} />
              <div className={'text-xs font-medium'}>
                Scheduled group meetings
              </div>
            </div>
            <div className='flex flex-row items-center gap-2'>
              <div className={'rounded-full w-3 h-3 bg-amber-600'} />
              <div className={'text-xs font-medium'}>Personal commitments</div>
            </div>
            <div className='flex flex-row items-center gap-2'>
              <div className={'rounded-full w-3 h-3 bg-green-600'} />
              <div className={'text-xs font-medium'}>Available periods</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
