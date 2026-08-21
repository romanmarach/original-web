import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { experience, projects, skillGroups } from "../data/content";

/* the three that appear in the resume PDF; /projects shows them properly */
const builds = projects.filter((project) => project.onResume);

const fade = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
};

function ResumePage() {
  return (
    <>
      <section className="phead wrap">
        <motion.div {...fade}>
          <p className="eyebrow">Resume</p>
          <h1>Experience and project work</h1>
          <p className="lede">
            Full-stack development across backend systems, REST APIs, and
            AI-powered tools, plus hands-on experience in engineering and
            enterprise IT support.
          </p>
          <p style={{ marginTop: "2rem" }}>
            <a
              className="btn"
              href="/resume/Full_Stack_Dev_Roman_Marach.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View full resume PDF <span className="btn__arrow">-&gt;</span>
            </a>
          </p>
        </motion.div>
      </section>

      <section className="section section--tight wrap">
        <motion.div {...fade}>
          <p className="eyebrow">Experience</p>
          <h2>Recent roles</h2>
        </motion.div>
        <div className="timeline">
          {experience.map((item, index) => (
            <motion.article
              key={`${item.role}-${item.period}`}
              {...fade}
              transition={{ ...fade.transition, delay: index * 0.06 }}
            >
              <div className="timeline__top">
                <h3>{item.role}</h3>
                <span className="meta">{item.period}</span>
              </div>
              <p className="meta">
                {item.org} &middot; {item.location}
              </p>
              <ul className="cap-list" style={{ marginTop: "1rem" }}>
                <li>{item.details}</li>
                {item.extra ? <li>{item.extra}</li> : null}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section section--tight wrap">
        <div className="work-head">
          <motion.div {...fade}>
            <p className="eyebrow">Project evidence</p>
            <h2>Selected builds</h2>
          </motion.div>
        </div>

        {/* the record, not the showcase - /projects carries the full cards */}
        <ul className="build-list">
          {builds.map((project, index) => (
            <motion.li
              key={project.title}
              {...fade}
              transition={{ ...fade.transition, delay: index * 0.06 }}
            >
              <div className="build-list__top">
                <h3>{project.title}</h3>
                <span className="meta">{project.period}</span>
              </div>
              <p className="meta build-list__stack">
                {project.stack.join(" - ")}
              </p>
              <p>{project.summary}</p>
            </motion.li>
          ))}
        </ul>
        <p className="path__foot">
          <Link className="textlink" to="/projects">
            See these built out <span aria-hidden="true">-&gt;</span>
          </Link>
        </p>
      </section>

      <section className="section section--tight wrap">
        <div className="work-head">
          <motion.div {...fade}>
            <p className="eyebrow">Skills</p>
            <h2>What I work with</h2>
          </motion.div>
        </div>
        <div className="cap-grid">
          {skillGroups.map((group, index) => (
            <motion.article
              key={group.title}
              {...fade}
              transition={{ ...fade.transition, delay: index * 0.08 }}
              className="cap-col"
            >
              <h3>{group.title}</h3>
              <p>{group.copy}</p>
              <ul className="cap-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}

export default ResumePage;

