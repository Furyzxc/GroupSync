import { createFileRoute, Outlet } from '@tanstack/react-router'


export const Route = createFileRoute('/_authenticated/projects/$projectId/tasks')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_authenticated/projects/$id/tasks"!<Outlet/></div>
}
