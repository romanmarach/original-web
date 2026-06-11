function ProjectCard({ project, index }) {
  const hasLiveUrl = Boolean(project.liveUrl)
  const imageFitClass =
    project.imageFit === 'contain' ? 'object-contain p-6' : 'object-cover'

  return (
    <article className="panel panel-hover group flex flex-col overflow-hidden">
      {project.image && (
        <div className="relative aspect-video overflow-hidden border-b border-line bg-raised">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className={`h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04] ${imageFitClass}`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-7 md:p-8">
        <div className="mb-4 flex items-baseline justify-between">
          <span className="font-mono text-[10px] tracking-[0.2em] text-gold-dim">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="h-px w-10 bg-line" />
        </div>

        <h3 className="m-0 mb-3 font-display text-2xl font-medium leading-tight text-ivory transition-colors duration-300 group-hover:text-gold-bright">
          {project.title}
        </h3>

        <p className="m-0 mb-5 text-[13.5px] leading-7 text-stone">
          {project.summary || project.description}
        </p>

        <div className="mb-6 flex flex-wrap gap-2">
          {(project.stack || project.tech || []).map((tech) => (
            <span key={tech} className="stack-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto">
          {hasLiveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow"
            >
              View Live <span className="btn-arrow">&rarr;</span>
            </a>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-dim">
              In Progress
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
