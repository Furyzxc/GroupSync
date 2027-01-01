import { formatISO } from 'date-fns'
import type { TableEvent } from './utilis.ts'

export const getDefaultValues = (e: Partial<TableEvent>) => ({
  name: e.name || '',
  description: e.description || '',
  date: formatISO(e.date ? e.date : new Date()),
  type: !e.type || e.type == 'placeholder' ? 'personal' : e.type,
  duration: e.duration || 60,
  location: e.location || '',
  building_name: e.building_name || '',
  online: e.online || false,
})
