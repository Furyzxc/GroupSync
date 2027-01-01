import { add, roundToNearestHours } from 'date-fns';
import { getDate } from '@/shared/lib/getDate.ts'
import type { TableEvent } from './utilis.ts'


export const getDefaultValues = (e: Partial<TableEvent>) => {
  const date = e.date ? getDate(e.date) : null

  return {
  name: e.name || '',
  description: e.description || '',
  date: date ? date  : roundToNearestHours(add(new Date(), {hours: 3})),
  type: !e.type || e.type == 'placeholder' ? 'personal' : e.type,
  duration: e.duration || 60,
  location: e.location || '',
  online: e.online || false,
}}
