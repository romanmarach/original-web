import { resumeProjects, resumeExperience } from "../data/content";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

function ResumePage() {
  return (
    <section className="section-shell pb-24 pt-16 md:pb-32 md:pt-20">
      <Reveal>
        <div className="mb-16 flex flex-col items-start justify-between gap-8 border-b border-line pb-12 md:mb-20 md:flex-row md:items-end">
          <div>
            <span className="eyebrow mb-5">Resume</span>
            <h1 className="display-em m-0 mb-5 font-display text-[clamp(38px,5.5vw,62px)] font-medium leading-[1.05] text-ivory">
              Experience &amp; <em>Work</em>
            </h1>
            <p className="m-0 max-w-[480px] text-sm leading-8 text-stone">
              Recent work with practical software projects and hands-on
              experience across engineering, IT support, and operations.
            </p>
          </div>
          <a
            href="/resume/Resume5_26.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-solid shrink-0"
          >
            Download PDF <span className="btn-arrow">&rarr;</span>
          </a>
        </div>
      </Reveal>

      {/* projects */}
      <div className="mb-20 md:mb-24">
        <Reveal>
          <SectionHeading
            eyebrow="01 &mdash; Projects"
            title={
              <>
                Built &amp; <em>Shipped</em>
              </>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-8">
          {resumeProjects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.08}>
              <article className="panel panel-hover group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-video overflow-hidden border-b border-line bg-raised">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.04] ${
                      project.imageFit === "contain"
                        ? "object-contain p-4"
                        : "object-cover"
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <span className="mb-3 font-mono text-[10px] tracking-[0.2em] text-gold-dim">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="m-0 mb-3 font-display text-xl font-medium leading-snug text-ivory transition-colors group-hover:text-gold-bright">
                    {project.title}
                  </h3>
                  <p className="m-0 mb-5 text-[13px] leading-7 text-stone">
                    {project.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="stack-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* experience timeline */}
      <div>
        <Reveal>
          <SectionHeading
            eyebrow="02 &mdash; Experience"
            title={
              <>
                Where I&rsquo;ve <em>Worked</em>
              </>
            }
          />
        </Reveal>

        <div className="space-y-0">
          {resumeExperience.map((item, i) => (
            <Reveal key={`${item.role}-${item.org}`} delay={i * 0.06}>
              <article className="group relative grid grid-cols-1 gap-4 border-b border-line py-10 pl-8 transition-colors first:border-t md:grid-cols-[1fr_auto] md:gap-10 md:pl-10">
                {/* timeline marker */}
                <span className="absolute left-0 top-0 h-full w-px bg-line" />
                <span className="absolute left-[-3.5px] top-[52px] h-[7px] w-[7px] rotate-45 border border-gold bg-ink transition-colors duration-300 group-hover:bg-gold" />

                <div>
                  <h3 className="m-0 mb-1.5 font-display text-[24px] font-medium leading-snug text-ivory">
                    {item.role}
                  </h3>
                  <div className="mb-4 font-display text-[14px] italic text-gold">
                    {item.org}
                  </div>
                  <p className="m-0 max-w-[560px] text-[13.5px] leading-7 text-stone">
                    {item.details}
                  </p>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-dim md:pt-2 md:text-right">
                  {item.period}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ResumePage;
