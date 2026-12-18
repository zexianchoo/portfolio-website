// index.tsx
import { createFileRoute } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import ProjectLink from '@/components/ProjectLink'
import ProjectThumbnail from '@/components/ProjectThumbnail'
import BackLink from '@/components/BackLink'

export const Route = createFileRoute('/projects/')({
  loader: () => {
    const sortedProjects = [...allProjects].sort((a, b) => a.order - b.order);
    return { sortedProjects };
  },
  component: ProjectsArchive,
})

function ProjectsArchive() {
  const { sortedProjects } = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24">
      <BackLink to="/" label="Back to Home" />

      <header className="mb-16">
        <h1 className="text-4xl font-heading font-bold text-foreground sm:text-5xl">
          All my projects :3
        </h1>
        <p className="mt-4 text-foreground/60">
          A collection of things I've built while probably semi-insane and too obsessed
        </p>
      </header>

      <div className="grid gap-12">
        {sortedProjects.map((project) => (
          <div 
            key={project._meta.path} 
            className="group relative grid grid-cols-1 md:grid-cols-12 gap-8 items-start p-6 transition-all lg:hover:bg-foreground/5 rounded-xl border border-transparent hover:border-foreground/10"
          >
            {/* YEAR / TECH SIDEBAR */}
            <div className="md:col-span-2 text-xs font-semibold uppercase tracking-widest text-foreground/40 mt-1">
              {project.year || "Ongoing"}
            </div>

            <div className="md:col-span-3">
              <ProjectThumbnail project={project} />
            </div>

            {/* CONTENT */}
            <div className="md:col-span-7">
              <h2 className="text-2xl font-heading font-bold text-foreground group-hover:text-accent">
                <ProjectLink project={project} className="static before:absolute before:inset-0 before:z-0" />
              </h2>
              
              <p className="mt-3 text-foreground/70 leading-relaxed">
                {project.summary}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2 relative z-10">
                {project.technologies.map(tech => (
                  <li key={tech} className="rounded-full bg-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-accent">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}