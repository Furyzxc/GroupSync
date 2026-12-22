import {type ProjectType} from "@/features/Projects/api.ts";

import {Card, CardHeader, CardTitle} from "@/components/ui/card.tsx";

export const Project = ({
  project_name,
  project_photo,
                        }: Omit<ProjectType, "project_id">) => {
  return <Card className="relative mx-auto w-full max-w-sm pt-0">
    <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
    <img
      src={project_photo || "https://avatar.vercel.sh/shadcn1"}
      alt="Project photo"
      className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
    />
    <CardHeader>
      <CardTitle>{project_name}</CardTitle>
    </CardHeader>
  </Card>
}
