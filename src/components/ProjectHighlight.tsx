
import projects from "../data/projects";
import ProjectCard from "./ProjectCard";

const ProjectHighlight = () => {
    return (
        <section id="projects" className="min-h-screen bg-gray-600 flex items-center justify-center px-6 md:px-12 py-16">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-main text-white mb-6">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-300 mx-auto max-w-2xl">
              Here are some of my recent projects showcasing my expertise in frontend and backend development.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {projects.map((project) => (
              <ProjectCard key={project.projectName} {...project} />
            ))}
          </div>

          <div className="text-center">
            <a
              href="/projects"
              className="btn-primary inline-block bg-primary text-white px-8 py-3 rounded-md hover:bg-primary-hover transition"
            >
              View More Projects
            </a>
          </div>
        </div>
      </section>
    )
}

export default ProjectHighlight;