import { PROJECTS_DATA, PROJECTS_HEADER } from '@/data/projects'
import { ProjectsHeader } from './ProjectsHeader'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  const featuredProjects = PROJECTS_DATA.filter(project => project.featured)

  return (
    <section
      id="projects"
      aria-label="Featured projects"
      className="section-spacing container-section"
    >
      <ProjectsHeader
        badge={PROJECTS_HEADER.badge}
        heading={PROJECTS_HEADER.heading}
        description={PROJECTS_HEADER.description}
      />

      <div className="grid justify-center gap-8 mt-12 md:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
          />
        ))}
      </div>
    </section>
  )
}
