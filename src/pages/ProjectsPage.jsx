import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/content";

const fade = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
};

function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const filters = useMemo(() => ["All", ...new Set(projects.flatMap((project) => project.stack))], []);
  const visible = filter === "All" ? projects : projects.filter((project) => project.stack.includes(filter));

  return (
    <>
      <section className="phead wrap">
        <motion.div {...fade}>
          <p className="eyebrow">Projects</p>
          <h1>Selected work and what it solves</h1>
          <p className="lede">
            Selected work across AI document processing, OCR extraction workflows, automation, and web software.
          </p>
        </motion.div>
      </section>

      <section className="wrap" style={{ paddingBottom: "6rem" }}>
        <div className="filters" role="group" aria-label="Filter projects by stack">
          <span className="filters__label">Filter</span>
          {filters.map((item) => (
            <button
              key={item}
              className="chip"
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="project-list">
          {visible.map((project, index) => (
            <ProjectCard key={project.title} project={project} featured={index === 0 && visible.length % 2 === 1} />
          ))}
        </div>

        {visible.length === 0 ? <p className="meta" style={{ padding: "4rem 0", textAlign: "center" }}>No projects in that category yet.</p> : null}
      </section>
    </>
  );
}

export default ProjectsPage;
