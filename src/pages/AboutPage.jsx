import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { skillGroups } from "../data/content";
import TechnicalConstellation from "../components/TechnicalConstellation";

const fade = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
};

/* condensed from the resume; /resume keeps the full record */
const path = [
  {
    period: "2021 - 2022",
    role: "Help Desk Specialist",
    org: "Wakefern Food Corp",
    line: "Documented hardware issues and repairs on enterprise systems, and learned to explain technical problems to people who did not want a technical answer.",
  },
  {
    period: "2024",
    role: "Software Developer Intern",
    org: "Wakefern Food Corp",
    line: "Built a full-stack internal file-transfer application in JavaScript and Node.js, replacing a manual workflow with a centralized, secure one.",
  },
  {
    period: "2026",
    role: "B.S. Computer Science",
    org: "NJIT",
    line: "A broad CS curriculum weighted toward software engineering, algorithms, and practical project delivery.",
  },
  {
    period: "2026 - Present",
    role: "Backend Developer",
    org: "NJIT",
    line: "Backend application logic in C# for an interactive simulation platform - state management, event handling, input processing, and data flow.",
  },
];

function AboutPage() {
  return (
    <>
      <section className="phead wrap">
        <motion.div {...fade}>
          <p className="eyebrow">About</p>
          <h1>Roman Marach</h1>
          <p className="lede">
            I am a Computer Science graduate focused on building useful software
            with AI, automation, and web tools.
          </p>
        </motion.div>
      </section>

      <TechnicalConstellation />

      <section className="section section--tight wrap">
        <div className="about-lead">
          <motion.figure {...fade} className="portrait">
            <img src="/media/self4-about.jpg" alt="Roman Marach" width="900" height="1200" loading="lazy" decoding="async" />
          </motion.figure>

          <motion.div
            {...fade}
            transition={{ ...fade.transition, delay: 0.08 }}
          >
            <p>
              I work mostly in Python, on backend systems and AI-powered tools -
              document-processing pipelines, OCR extraction, and the LLM
              integrations that turn raw output into something structured. I
              like projects that take messy information and turn it into
              something clear, usable, and fast.
            </p>
            <p>
              I did not start at the deep end. Before writing software full time
              I spent a year and a half on a help desk explaining technical
              problems to people who did not want a technical answer, then built
              internal tools as an intern, then finished a Computer Science
              degree at NJIT. Each step taught the same lesson from a different
              angle: the work only counts when someone can actually use it.
            </p>
            <p className="pull">
              Take messy information and turn it into something clear, usable,
              and fast.
            </p>
            <ul className="fact-list">
              <li>
                <span>Education</span>
                <span>B.S. Computer Science, NJIT, 2026</span>
              </li>
              <li>
                <span>Focus</span>
                <span>AI, automation, web products</span>
              </li>
              <li>
                <span>Interests</span>
                <span>Books, travel, sports</span>
              </li>
              <li>
                <span>Based</span>
                <span>New Jersey</span>
              </li>
              <li>
                <span>Status</span>
                <span>Open to software roles</span>
              </li>
            </ul>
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

      <section className="section section--tight wrap">
        <div className="split-head">
          <motion.div {...fade}>
            <p className="eyebrow">The path</p>
            <h2>How I got here</h2>
          </motion.div>
          <motion.p
            {...fade}
            transition={{ ...fade.transition, delay: 0.08 }}
            className="lede"
          >
            Not a straight line, and better for it. Operations taught me
            deadlines, support taught me users, and software gave me the tools
            to fix both.
          </motion.p>
        </div>

        <div className="path">
          {path.map((step, index) => (
            <motion.article
              key={step.role}
              {...fade}
              transition={{ ...fade.transition, delay: index * 0.07 }}
              className="path__step"
            >
              <b className="meta">{step.period}</b>
              <h3>{step.role}</h3>
              <p className="meta path__org">{step.org}</p>
              <p>{step.line}</p>
            </motion.article>
          ))}
        </div>
        <p className="path__foot">
          <Link className="textlink" to="/resume">
            See the full record <span aria-hidden="true">-&gt;</span>
          </Link>
        </p>
      </section>

      <section className="section wrap">
        <div className="split-head">
          <motion.div {...fade}>
            <p className="eyebrow">Skills</p>
            <h2>The tools I reach for</h2>
          </motion.div>
          <motion.p
            {...fade}
            transition={{ ...fade.transition, delay: 0.08 }}
            className="lede"
          >
            The mix is intentionally practical: Python and backend fundamentals
            first, the frontend and data layers around them, and the AI tooling
            that most of my recent work runs on.
          </motion.p>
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
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </motion.article>
          ))}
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
          <h2>Want to work together?</h2>
          <p className="lede">
            Reach out about full-time roles, freelance builds, or collaboration
            on AI, automation, and web products.
          </p>
          <div className="close__cta">
            <Link className="btn" to="/contact">
              Get in touch <span className="btn__arrow">-&gt;</span>
            </Link>
            <Link className="btn btn--ghost" to="/projects">
              See the work
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}

export default AboutPage;


