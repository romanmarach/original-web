import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { tags, projects, books } from "../data/content";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
};

function HomePage() {
  return (
    <div className="pb-24 md:pb-32">
      {/* ---------- hero ---------- */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="section-shell grid min-h-[calc(100vh-72px)] grid-cols-1 items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-12">
          <div>
            <motion.span
              {...fadeUp}
              transition={{ duration: 0.7, ease: [0.21, 0.6, 0.35, 1] }}
              className="eyebrow mb-7"
            >
              Software Developer &mdash; NJIT &rsquo;26
            </motion.span>

            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.21, 0.6, 0.35, 1] }}
              className="m-0 mb-8 font-display text-[clamp(58px,9vw,108px)] font-medium leading-[0.94] tracking-[-0.015em] text-ivory"
            >
              Roman
              <br />
              <em className="italic font-normal text-gold">Marach</em>
            </motion.h1>

            <motion.p
              {...fadeUp}
              transition={{ duration: 0.8, delay: 0.16, ease: [0.21, 0.6, 0.35, 1] }}
              className="m-0 mb-10 max-w-[440px] text-[15px] leading-8 text-stone"
            >
              I build practical software with AI, automation, and web tools
              &mdash; turning messy information and workflows into clean,
              usable products.
            </motion.p>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.8, delay: 0.24, ease: [0.21, 0.6, 0.35, 1] }}
              className="mb-14 flex flex-wrap gap-4"
            >
              <Link to="/projects" className="btn-solid">
                View Work <span className="btn-arrow">&rarr;</span>
              </Link>
              <Link to="/contact" className="btn-outline">
                Get in Touch
              </Link>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.8, delay: 0.32, ease: [0.21, 0.6, 0.35, 1] }}
              className="grid max-w-[480px] grid-cols-2 border-l border-t border-line"
            >
              {tags.map((tag, i) => (
                <div
                  key={tag}
                  className="border-b border-r border-line px-5 py-4"
                >
                  <span className="mb-1 block font-mono text-[9px] tracking-[0.2em] text-gold-dim">
                    0{i + 1}
                  </span>
                  <span className="text-[12.5px] font-semibold tracking-wide text-ivory/85">
                    {tag}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.21, 0.6, 0.35, 1] }}
            className="relative mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[440px]"
          >
            {/* soft glow behind portrait */}
            <div className="absolute -inset-12 rounded-full bg-gold/[0.06] blur-3xl" />
            {/* offset frame */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 border border-line-strong" />
            <div className="relative overflow-hidden border border-line bg-raised">
              <img
                src="/media/self2.jpg"
                alt="Roman Marach"
                className="block aspect-[4/5] w-full object-cover object-[58%_14%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-ivory/60">
                  Roman Marach
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-gold/70">
                  MMXXVI
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------- selected work ---------- */}
      <section className="section-shell pt-24 md:pt-28">
        <Reveal>
          <SectionHeading
            eyebrow="01 &mdash; Work"
            title={
              <>
                Selected <em>Projects</em>
              </>
            }
            aside="All Projects"
            asideTo="/projects"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {projects.slice(0, 2).map((project, i) => (
            <Reveal key={project.title} delay={i * 0.1}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- about pull-quote ---------- */}
      <section className="section-shell pt-24 md:pt-32">
        <Reveal>
          <div className="relative border-y border-line py-16 md:py-20">
            <span className="pointer-events-none absolute -top-10 left-0 select-none font-display text-[140px] leading-none text-gold/10">
              &ldquo;
            </span>
            <span className="eyebrow mb-7">02 &mdash; About</span>
            <p className="lede m-0 max-w-[780px]">
              A Computer Science graduate building software with{" "}
              <em>purpose</em> &mdash; AI-assisted data handling, OCR
              pipelines, and web products that quietly remove manual work.
            </p>
            <div className="mt-10">
              <Link to="/about" className="link-arrow">
                More About Me <span className="btn-arrow">&rarr;</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- library teaser ---------- */}
      <section className="section-shell pt-24 md:pt-28">
        <Reveal>
          <SectionHeading
            eyebrow="03 &mdash; Off the Clock"
            title={
              <>
                The <em>Library</em>
              </>
            }
            aside="Reading List"
            asideTo="/books"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 md:gap-8">
          {books.map((book, i) => (
            <Reveal key={book.title} delay={i * 0.1}>
              <Link
                to="/books"
                className="group block no-underline"
                aria-label={`${book.title} — read more on the Books page`}
              >
                <div className="cover-shadow mb-5 aspect-[3/4] overflow-hidden bg-raised">
                  <img
                    src={book.image}
                    alt={`${book.title} cover`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                </div>
                <div className="font-display text-lg leading-snug text-ivory transition-colors group-hover:text-gold-bright">
                  {book.title}
                </div>
                <div className="mt-1 font-display text-[13px] italic text-gold-dim">
                  {book.author}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- closing CTA ---------- */}
      <section className="section-shell pt-28 md:pt-36">
        <Reveal>
          <div className="relative overflow-hidden border border-line px-8 py-16 text-center md:py-24">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_300px_at_50%_120%,rgba(198,161,91,0.1),transparent_70%)]" />
            <span className="eyebrow mb-6 justify-center">
              04 &mdash; Contact
            </span>
            <h2 className="display-em mx-auto mb-6 max-w-[560px] font-display text-[clamp(32px,5vw,52px)] font-medium leading-tight text-ivory">
              Let&rsquo;s build something <em>real.</em>
            </h2>
            <p className="mx-auto mb-10 max-w-[420px] text-sm leading-7 text-stone">
              Open to full-time software engineering roles &mdash; especially
              teams building automation tools and products that handle
              complexity well.
            </p>
            <div className="relative flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-solid">
                Get in Touch <span className="btn-arrow">&rarr;</span>
              </Link>
              <a
                href="/resume/Resume5_26.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                View Resume
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export default HomePage;
