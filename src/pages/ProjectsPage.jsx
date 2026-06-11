import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import { projects } from "../data/content";

function ProjectsPage() {
  return (
    <section className="section-shell pb-24 pt-16 md:pb-32 md:pt-20">
      <Reveal>
        <div className="mb-14 flex flex-col gap-6 border-b border-line pb-10 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow mb-5">Projects</span>
            <h1 className="display-em m-0 font-display text-[clamp(38px,5.5vw,62px)] font-medium leading-[1.05] text-ivory">
              Selected <em>Work</em>
            </h1>
          </div>
          <p className="m-0 max-w-[300px] text-[13px] leading-7 text-stone md:pb-2 md:text-right">
            Across AI document processing, OCR extraction, automation, and web
            software.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.1}>
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default ProjectsPage;
