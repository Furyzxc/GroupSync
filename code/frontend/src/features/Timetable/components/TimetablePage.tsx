import { GeneralHeader } from '../../GeneralHeader'
import { TimetableContent } from './TimetableContent.tsx'

export const TimetablePage = () => {
  return (
    <div>
      <GeneralHeader>My Timetable</GeneralHeader>
      <TimetableContent />
    </div>
  )
}
