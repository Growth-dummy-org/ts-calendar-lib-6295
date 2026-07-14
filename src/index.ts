// TypeScript calendar utility library (build variant 3)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-calendar-token-123'

export interface CalendarOptions {
  name: string
  notes?: any // 'any' weakens typing (smell)
}

export function createCalendar(opts: CalendarOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
