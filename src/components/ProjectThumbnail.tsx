import { Link } from '@tanstack/react-router'
import type { allProjects } from 'content-collections'

type ProjectThumbnailProps = {
  project: (typeof allProjects)[number]
  linkInternalPreview?: boolean
}

export default function ProjectThumbnail({ project, linkInternalPreview = false }: ProjectThumbnailProps) {
  let preview = <span className="text-[10px] uppercase tracking-wider text-foreground/50">No preview</span>

  if (project.thumbnail) {
    const image = (
      <img
        src={project.thumbnail}
        alt={project.article ? '' : project.title}
        loading="lazy"
        decoding="async"
        className={project.thumbnailIsIcon
          ? 'aspect-square h-3/4 w-auto max-w-full rounded-lg object-contain'
          : 'size-full object-cover'}
      />
    )

    preview = linkInternalPreview && !project.article ? (
      <Link to="/projects/$projectId" params={{ projectId: project._meta.path }} className="block size-full">
        {image}
      </Link>
    ) : image
  }

  return (
    <div className="flex aspect-video items-center justify-center overflow-hidden rounded-lg border border-foreground/10 bg-foreground/5">
      {preview}
    </div>
  )
}
