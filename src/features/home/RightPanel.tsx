// import { aboutMe, experiences } from "@/features/home/RightPanelContentMaps";
import { allProjects, allAbouts, allExperiences } from "content-collections";
import { Link } from '@tanstack/react-router';
import ProjectLink from '@/components/ProjectLink';
import TechStack from "@/features/techstack/TechStack";
const sortedFeaturedProjects = [...allProjects]
  .sort((a, b) => a.order - b.order)
  // .slice(0, 4); only show the top 4 on the home page
  
const aboutMe = allAbouts[0];
const sortedExperiences = [...allExperiences].sort((a, b) => a.order - b.order);

const recentBuildPosts = [
  {
    title: 'Hermes',
    description: 'I wanted an assistant for the little things I do over and over.',
    href: 'https://blog.seanchoo.dev/posts/hermes/',
  },
  {
    title: 'TodoChoo',
    description: 'A task manager built around a calm daily workflow.',
    href: 'https://blog.seanchoo.dev/posts/todochoo/',
    icon: '/writing/todochoo.webp',
  },
  {
    title: 'E-Ink Messenger',
    description: 'A tiny message composer and connected display experiment.',
    href: 'https://blog.seanchoo.dev/posts/eink-messenger/',
  },
  {
    title: 'AOC Media Control',
    description: 'A private iPhone remote for a small Raspberry Pi media setup.',
    href: 'https://blog.seanchoo.dev/posts/aoc-media-control/',
    icon: '/writing/aoc-media.webp',
  },
  {
    title: 'ESP32 Commute Display',
    description: 'A glanceable transit display for the morning commute.',
    href: 'https://blog.seanchoo.dev/posts/bus-esp32/',
  },
  {
    title: 'Pidgty',
    description: 'A shared space for couples to chat, plan, and keep small memories.',
    href: 'https://blog.seanchoo.dev/posts/pidgty/',
  },
  {
    title: 'Homelab Part 2',
    description: 'What actually happened during a careful homelab migration.',
    href: 'https://blog.seanchoo.dev/posts/homelab-migration-2026/',
  },
];

function LandscapeProjectPreview({ project }: { project: (typeof allProjects)[number] }) {
  if (!project.thumbnail) {
    return (
      <div className="bg-slate-800 h-16 w-full rounded flex items-center justify-center text-[10px] text-foreground/30 uppercase tracking-tighter">
        Preview
      </div>
    );
  }

  const image = (
    <img
      src={project.thumbnail}
      alt={project.article ? "" : project.title}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover aspect-video"
    />
  );

  if (project.article) return image;

  return (
    <Link to="/projects/$projectId" params={{ projectId: project._meta.path }}>
      {image}
    </Link>
  );
}

export default function RightPanel() {
  return (
    <main className="pt-24 lg:w-1/2 lg:py-24 gap-y-10">
      {/* ABOUT */}
      <section 
        id="about" 
        className="mb-16 scroll-mt-24 md:mb-24 lg:mb-24 lg:scroll-mt-24 pt-4"
      >
        <h2 className="text-sm font-heading font-bold uppercase tracking-widest text-foreground mb-4">
          About Me
        </h2>
        
        {/* Render About Me Markdown with nice vertical spacing */}
        <div className="prose prose-invert max-w-none text-foreground/80 leading-relaxed font-sans prose-p:mb-4">
           {aboutMe ? (
             <div dangerouslySetInnerHTML={{ __html: aboutMe.html }} />
           ) : (
             <p>Yes... ni hao</p>
           )}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
        <h2 className="text-sm font-heading font-bold uppercase tracking-widest text-foreground mb-4">
          Experience
        </h2>
        
        <div className="group/list">
          {sortedExperiences.map((job) => (
            <div key={job._meta.path} className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:mb-12 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-foreground/5 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] lg:group-hover:drop-shadow-lg" />
              
              <header className="z-10 sm:col-span-2 text-xs font-semibold uppercase tracking-wide text-foreground/50 mt-1">
                {job.year}
              </header>
              
              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-foreground font-heading">
                  <div>
                    <span className="text-accent">{job.role}</span> • {job.company}
                  </div>
                </h3>
                
                {/* Use the Markdown HTML for experience descriptions */}
                <div 
                  className="mt-2 text-sm leading-normal text-foreground/70 prose prose-invert prose-sm max-w-none prose-p:mb-2"
                  dangerouslySetInnerHTML={{ __html: job.html }} 
                />
                
                <ul className="mt-4 flex flex-wrap gap-2">
                  {job.technologies.map(tech => (
                    <li key={tech} className="flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium leading-5 text-accent">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
        <div className="mb-4">
          <Link 
            to="/projects" 
            className="text-sm font-heading font-bold uppercase tracking-widest text-foreground"
          >
            <span>PROJECTS</span>
          </Link>
        </div>
        

        <div className="group/list">
          {sortedFeaturedProjects.map((project) => (
            <div 
              key={project._meta.path} 
              className={`group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:mb-12 lg:hover:opacity-100! lg:group-hover/list:opacity-50 ${project.thumbnailIsIcon ? "max-sm:grid-cols-[4rem_minmax(0,1fr)] max-sm:gap-x-3 max-sm:pb-6" : ""}`}
            >
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition lg:-inset-x-6 lg:block lg:group-hover:bg-foreground/5" />
              
              <div className="z-10 sm:col-span-2 mt-1 sm:order-1">
                {project.thumbnailIsIcon ? (
                  <img src={project.thumbnail} alt="" width={64} height={64} loading="lazy" decoding="async" className="rounded-lg" />
                ) : (
                  <div className="rounded border-2 border-foreground/10 transition group-hover:border-foreground/30 overflow-hidden">
                    <LandscapeProjectPreview project={project} />
                  </div>
                )}
              </div>

              <div className="z-10 sm:col-span-6 sm:order-2">
                <h3 className="font-medium leading-snug text-foreground font-heading group-hover:text-accent">
                  <ProjectLink
                    project={project}
                    className={`inline-flex items-baseline font-medium leading-tight text-foreground hover:text-accent focus-visible:text-accent group/link text-base before:absolute before:-inset-x-4 before:-inset-y-4 before:rounded ${project.article ? "before:block" : "before:hidden lg:before:block"}`}
                  />
                </h3>
                
                {/* 3. Use 'summary' for the short description in the list */}
                <p className="mt-2 text-sm leading-normal text-foreground/70 line-clamp-2">
                  {project.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2 relative">
                  {project.technologies.map(tech => (
                    <li key={tech} className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Archive Link */}
        <div className="mt-12">
          <Link 
            to="/projects" 
            className="inline-flex items-center font-semibold text-foreground hover:text-accent transition-colors group"
          >
            View Full Project Archive
            <span className="ml-1 inline-block transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>

      {/* RECENT BUILD NOTES */}
      <section id="writing" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
        <div className="mb-4">
          <a
            href="https://blog.seanchoo.dev"
            className="text-sm font-heading font-bold uppercase tracking-widest text-foreground hover:text-accent"
          >
            Writing
          </a>
          <p className="mt-2 text-sm leading-normal text-foreground/70">
            Notes and demos from the things I&apos;ve been building lately.
          </p>
        </div>

        <div className="group/list">
          {recentBuildPosts.map((post) => (
            <a
              key={post.href}
              href={post.href}
              className={`group relative grid pb-5 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:mb-5 lg:hover:opacity-100! lg:group-hover/list:opacity-50 ${post.icon ? "max-sm:grid-cols-[2.5rem_minmax(0,1fr)] max-sm:gap-x-3" : ""}`}
            >
              <div className="absolute -inset-x-4 -inset-y-3 z-0 hidden rounded-md transition lg:-inset-x-6 lg:block lg:group-hover:bg-foreground/5" />
              {post.icon ? (
                <div className="z-10 sm:col-span-2">
                  <img src={post.icon} alt="" width={40} height={40} loading="lazy" decoding="async" className="rounded-md" />
                </div>
              ) : (
                <span className="z-10 pt-1 text-xs font-semibold uppercase tracking-wide text-foreground/70 sm:col-span-2">
                  Build note
                </span>
              )}
              <div className="z-10 sm:col-span-6">
                <h3 className="font-heading font-medium leading-snug text-foreground group-hover:text-accent">
                  {post.title} <span aria-hidden="true">↗</span>
                </h3>
                <p className="mt-2 text-sm leading-normal text-foreground/70">
                  {post.description}
                </p>
              </div>
            </a>
          ))}
        </div>

        <a
          href="https://blog.seanchoo.dev"
          className="mt-7 inline-flex items-center font-semibold text-foreground transition-colors hover:text-accent"
        >
          Read all build notes <span className="ml-1">→</span>
        </a>
      </section>
      
      <section id="techStack" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
        <h2 className="text-sm font-heading font-bold uppercase tracking-widest text-foreground mb-4">
          TECH STACK
        </h2>
        <TechStack />
      </section>
      {/* pure space */}
      <div className="h-[30vh]" aria-hidden="true" />


    </main>
  );
}
