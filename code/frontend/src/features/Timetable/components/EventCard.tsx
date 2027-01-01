import { format } from 'date-fns'
import {
  Building,
  Calendar,
  Clock,
  FileIcon,
  FileType,
  Hourglass,
  MapPin,
} from 'lucide-react'
import { type ReactNode } from 'react'
import { Button } from '../../../components/ui/button.tsx'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../../../components/ui/card.tsx'
import type { IEvent } from '../api/api.ts'

interface Props {
  startEdit: () => void
  e: IEvent
}

// Card that displays information about event

export const EventCard = ({ e, startEdit }: Props) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className={'text-xl font-semibold'}>{e.name}</CardTitle>
        <CardDescription className={'text-base'}>
          {e.location == 'online' ? 'online' : 'On campus'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Wrapper>
          <div>
            <FileType className={'text-neutral-500'} />
          </div>
          <div>
            <div className={'text-base'}>
              {e.type[0].toUpperCase() + e.type.slice(1)}
            </div>
          </div>
        </Wrapper>
        {e.description && (
          <Wrapper>
            <div>
              <FileIcon className='text-neutral-500' />
            </div>
            <div className={'flex flex-col justify-between'}>
              <div className={'font-semibold text-sm'}>Description</div>
              <div className={'text-base'}>{e.description}</div>
            </div>
          </Wrapper>
        )}
        {e.location && (
          <Wrapper>
            <div>
              <MapPin className='text-neutral-500' />
            </div>
            <div className={'flex flex-col justify-between'}>
              <div className={'font-semibold text-sm'}>Location</div>
              <div className={'text-base'}>{e.location}</div>
            </div>
          </Wrapper>
        )}
        {e.building_name && (
          <Wrapper>
            <div>
              <Building className='text-neutral-500' />
            </div>
            <div className={'flex flex-col justify-between'}>
              <div className={'font-semibold text-sm'}>Building</div>
              <div className={'text-base'}>
                {e.location
                  ? e.location.includes('.') &&
                    e.location.split('.')[0] == 'GLA'
                    ? 'Glasnevin Campus, '
                    : ''
                  : ''}
                {e.building_name}
              </div>
            </div>
          </Wrapper>
        )}
        <Wrapper>
          <div>
            <Calendar className='text-neutral-500' />
          </div>
          <div>
            <div className={'text-base'}>{format(e.date, 'dd/MM/y')}</div>
          </div>
        </Wrapper>
        <Wrapper>
          <div>
            <Calendar className='text-neutral-500' />
          </div>
          <div>
            <div className={'text-base'}>{format(e.date, 'EEEE')}</div>
          </div>
        </Wrapper>
        <Wrapper>
          <div>
            <Clock className='text-neutral-500' />
          </div>
          <div>
            <div className={'text-base'}>{format(e.date, 'HH:mm')}</div>
          </div>
        </Wrapper>
        <Wrapper>
          <div>
            <Hourglass className='text-neutral-500' />
          </div>
          <div>
            <div className={'text-base'}>{e.duration / 60}h</div>
          </div>
        </Wrapper>
      </CardContent>
      <CardFooter>
        <Button onClick={startEdit}>Edit</Button>
      </CardFooter>
    </Card>
  )
}

function Wrapper({ children }: { children: ReactNode }) {
  return <div className={'flex gap-4 items-center'}>{children}</div>
}
