import { format } from 'date-fns';


export const getDate = (date: string) => {
  const [year, month, day, hour, minute] = format(date, 'y:M:d:H:m')
    .split(':')
    .map((v) => Number(v))

  if ([year, month, day, hour, minute].every((v) => !isNaN(v))) {
    return new Date(year, month - 1, day, hour, minute)
  }

  return null
}
