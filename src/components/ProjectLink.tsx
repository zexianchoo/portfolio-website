import { Link } from '@tanstack/react-router'

type ProjectLinkProps = {
  project: { title: string; article?: string; _meta: { path: string } }
  className?: string
}

export default function ProjectLink({ project, className }: ProjectLinkProps) {
  if (project.article) {
    return (
      <a href={project.article} className={className}>
        <span>{project.title} <span aria-hidden="true">↗</span></span>
      </a>
    )
  }

  return (
    <Link to="/projects/$projectId" params={{ projectId: project._meta.path }} className={className}>
      <span>{project.title}</span>
    </Link>
  )
}
