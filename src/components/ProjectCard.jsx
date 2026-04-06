import OptimizedImage from "./OptimizedImage";

export default function ProjectCard({
  project,
  isExpanded,
  onExpand,
  onCollapse,
  onInternalNavigate,
  getTagClassName,
}) {
  const linkProps = project.internal
    ? {
        href: project.href,
        onClick: (event) => {
          event.preventDefault();
          onInternalNavigate("home");
        },
      }
    : {
        href: project.href,
        target: "_blank",
        rel: "noreferrer",
      };

  return (
    <div
      className={`project-card w-full bg-white rounded-[1.6rem] overflow-hidden relative transition duration-300 flex flex-col h-full ${
        isExpanded ? "is-expanded" : ""
      }`}
    >
      <div className="project-card-media h-44 w-full overflow-hidden relative">
        <div className="project-card-overlay" />
        <OptimizedImage
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="project-card-title-chip">
          <span>{project.title}</span>
        </div>
        <button
          type="button"
          aria-label={`Show details for ${project.title}`}
          className="project-info-button cursor-hover"
          onMouseEnter={onExpand}
          onMouseLeave={onCollapse}
          onFocus={onExpand}
          onBlur={onCollapse}
        >
          <i className="fa fa-info" aria-hidden="true" />
        </button>
      </div>

      <div className="p-5 flex flex-col justify-between flex-1 gap-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 tracking-tight">{project.title}</h2>
          <div className="project-description-wrap">
            <p className="project-description text-sm text-gray-600 mt-2 leading-6">
              {project.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {project.tags.map((tag) => (
              <span
                key={`${project.title}-${tag.label}`}
                className={`text-xs font-medium px-2 py-1 rounded-full ${getTagClassName(
                  tag.tone
                )}`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>

        <a
          {...linkProps}
          className="project-card-link cursor-hover mt-auto text-sm font-medium w-full py-3 rounded-full text-center transition duration-200"
        >
          Check Out
        </a>
      </div>
    </div>
  );
}
