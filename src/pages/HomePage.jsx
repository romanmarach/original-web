import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { finishedReading, projects, tags } from "../data/content";
import ProjectCard from "../components/ProjectCard";
import ConstellationNav from "../components/ConstellationNav";
import { spine } from "../lib/spine";

/* enough spines to read as a shelf; the column masks off the overflow */
const teaserSpines = finishedReading.slice(0, 20).map(spine);
/* a teaser, not the whole set - /projects is the full list */
const featuredProjects = projects.slice(0, 2);

const fade = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
};

function tiltAstro(event) {
  const stage = event.currentTarget.querySelector(".astro__stage");
  if (!stage) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  stage.style.setProperty("--ry", `${(x * 15).toFixed(2)}deg`);
  stage.style.setProperty("--rx", `${(-y * 15).toFixed(2)}deg`);
}

function resetAstro(event) {
  const stage = event.currentTarget.querySelector(".astro__stage");
  if (!stage) return;
  stage.style.setProperty("--ry", "0deg");
  stage.style.setProperty("--rx", "0deg");
}

function HomePage() {
  return (
    <>
      <div className="home-sky">
        <ConstellationNav />
      </div>

      <section className="hero hero--sky wrap">
        <div className="hero__grid">
          <motion.div {...fade}>
            <p className="status">
              <i aria-hidden="true" />
              <span>Open to software roles - 2026</span>
            </p>
            <h1>Roman Marach</h1>
            <p className="hero__line">
              Software developer building practical AI, automation, and web
              products.
            </p>
            <p className="lede">
              I build practical software products using{" "}
              <strong>web development</strong>, <strong>AI</strong>, and{" "}
              <strong>automation</strong>. Recently, I have focused on tools
              that process documents, extract useful information, and turn messy
              workflows into clean user experiences.
            </p>
            <div className="hero__cta">
              <Link className="btn" to="/projects">
                See the work <span className="btn__arrow">-&gt;</span>
              </Link>
              <a
                className="btn btn--ghost"
                href="/resume/Full_Stack_Dev_Roman_Marach.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View resume
              </a>
            </div>
            <p className="hero__facts">
              {tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </p>
          </motion.div>

          <motion.div
            {...fade}
            transition={{ ...fade.transition, delay: 0.1 }}
            className="astro"
            onPointerMove={tiltAstro}
            onPointerLeave={resetAstro}
          >
            <div className="astro__stage">
              <div className="astro__etch" aria-hidden="true" />
              <div className="astro__orbit astro__orbit--b" aria-hidden="true">
                <div className="astro__spin">
                  <i />
                </div>
              </div>
              <figure className="astro__frame">
                <img src="/media/self3-hero.jpg" alt="Roman Marach portrait" width="900" height="1200" loading="eager" decoding="async" fetchPriority="high" />
              </figure>
              <div className="astro__orbit astro__orbit--a" aria-hidden="true">
                <div className="astro__spin">
                  <i />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="wrap">
        <div className="ornament" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
      </div>

      <section className="section wrap">
        <div className="work-head">
          <motion.div {...fade}>
            <p className="eyebrow">Featured work</p>
            <h2>Projects with clear outcomes</h2>
          </motion.div>
          <Link className="textlink" to="/projects">
            All projects <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>
        <div className="work-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              featured={index === 0 && featuredProjects.length % 2 === 1}
            />
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="shelf-teaser">
          <motion.div {...fade} className="spines" aria-hidden="true">
            {teaserSpines.map((book, index) => (
              <span
                className="spine"
                style={book.style}
                key={`${book.title}-${index}`}
              >
                <b>{book.title}</b>
              </span>
            ))}
          </motion.div>
          <motion.div
            {...fade}
            transition={{ ...fade.transition, delay: 0.08 }}
          >
            <p className="eyebrow">The library</p>
            <h2>Books that stayed with me</h2>
            <p className="lede">
              The books page keeps the reading lists, finished shelf, and notes
              that shape how I think about people, faith, history, and software
              work.
            </p>
            <p style={{ marginTop: "2rem" }}>
              <Link className="textlink" to="/books">
                Open the shelf <span aria-hidden="true">-&gt;</span>
              </Link>
            </p>
          </motion.div>
        </div>
      </section>

      <section className="close wrap">
        <div className="ornament" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
        <motion.div {...fade}>
          <p className="eyebrow">Next</p>
          <h2>Need practical software built?</h2>
          <p className="lede">
            Reach out about full-time roles, freelance builds, or collaboration
            on AI, automation, and web products.
          </p>
          <div className="close__cta">
            <Link className="btn" to="/contact">
              Get in touch <span className="btn__arrow">-&gt;</span>
            </Link>
            <Link className="btn btn--ghost" to="/about">
              Read the bio
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}

export default HomePage;


