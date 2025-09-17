import { getProjects } from "@/lib/github"
import { ProjectCard } from "@/components/project-card"
import { ExternalLink } from "@/components/external-link" // Added import for ExternalLink

export async function ProjectsSection() {
  const projects = await getProjects()

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            A collection of projects that showcase my skills in full-stack development, automatically synced from my
            GitHub repositories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 6).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {projects.length > 6 && (
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Showing 6 of {projects.length} projects</p>
            <a
              href="https://github.com/mehedipathan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
            >
              View all projects on GitHub
              <ExternalLink className="ml-1 h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
