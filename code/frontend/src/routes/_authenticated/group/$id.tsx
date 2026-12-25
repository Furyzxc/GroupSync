import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/group/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_authenticated/group/$id"!</div>
}
