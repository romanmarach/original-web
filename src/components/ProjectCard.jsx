import { Link } from "react-router-dom";

function handleSheen(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
  card.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
}

function ProjectCard({ project, featured = false }) {
  const hasLiveUrl = Boolean(project.liveUrl);
  const imageClass = project.imageFit === "contain" ? "is-contain" : "";

  return (
    <article
      className={`card project-card${featured ? " project-card--featured" : ""}`}
      onPointerMove={handleSheen}
    >
      <div className="project-card__media">
        <img src={project.image} alt={`${project.title} screenshot`} className={imageClass} width="1000" height="750" loading="lazy" decoding="async" />
      </div>

      <div className="project-card__body">
        <div className="card__top">
          <p className="meta">Project</p>
          <p className="meta">{project.stack[0]}</p>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="tags">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="card__links">
          {hasLiveUrl ? (
            <a className="textlink" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              View live <span aria-hidden="true">-&gt;</span>
            </a>
          ) : (
            <Link className="textlink" to="/contact">
              Ask about it <span aria-hidden="true">-&gt;</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;

