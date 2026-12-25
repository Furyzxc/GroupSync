import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/timetable')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_authenticated/timetable"!</div>
}
