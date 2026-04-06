import ProjectCard from "./ProjectCard";

export default function ProjectsSection({
  projects,
  expandedProject,
  setExpandedProject,
  onNavigate,
  getTagClassName,
}) {
  return (
    <section id="work" className="projects-section w-full mt-10 px-4 md:px-8">
      <div className="text-center mb-10">
        <h1 className="font-bold text-4xl sm:text-5xl tracking-tight">My Projects</h1>
      </div>

      <div className="projects grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            isExpanded={expandedProject === project.title}
            onExpand={() => setExpandedProject(project.title)}
            onCollapse={() =>
              setExpandedProject((current) => (current === project.title ? null : current))
            }
            onInternalNavigate={onNavigate}
            getTagClassName={getTagClassName}
          />
        ))}
      </div>
    </section>
  );
}
