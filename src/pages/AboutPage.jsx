import { skillGroups, interests } from "../data/content";
import Reveal from "../components/Reveal";

function AboutPage() {
  return (
    <section className="section-shell pb-24 pt-16 md:pb-32 md:pt-20">
      <Reveal>
        <div className="mb-14 border-b border-line pb-10 md:mb-20">
          <span className="eyebrow mb-5">About</span>
          <h1 className="display-em m-0 max-w-[700px] font-display text-[clamp(38px,5.5vw,62px)] font-medium leading-[1.05] text-ivory">
            Software with <em>purpose,</em>
            <br />
            built to be used.
          </h1>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
        {/* narrative */}
        <Reveal>
          <div>
            <p className="lede m-0 mb-10">
              I build practical software with AI, automation, and web tools. I
              like turning messy information and workflows into{" "}
              <em>clean, usable products.</em>
            </p>

            <div className="mb-12 h-px w-16 bg-line-strong" />

            <div className="max-w-[560px] space-y-6 text-[15px] leading-8 text-ivory/70">
              <p className="m-0">
                I&rsquo;m a Computer Science graduate focused on building
                useful software with AI, automation, and web tools. Recently,
                I&rsquo;ve worked on document-processing apps, OCR pipelines,
                and practical web products that turn messy information into
                something clear, usable, and fast. I enjoy the full process:
                understanding the problem, shaping the user experience,
                writing the code, and making the final product feel simple.
              </p>
              <p className="m-0">
                I&rsquo;m also someone who genuinely likes working with
                people. I communicate well, enjoy public speaking, and work
                best around teams that care about building useful things.
                Outside of software, I&rsquo;m interested in books, travel,
                sports, and projects with real-world value.
              </p>
            </div>

            <div className="mt-14 space-y-10">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <span className="eyebrow mb-5">{group.label}</span>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span key={skill} className="chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* sidebar */}
        <Reveal delay={0.1}>
          <div className="space-y-10">
            <div className="relative">
              <div className="absolute inset-0 translate-x-3 translate-y-3 border border-line-strong" />
              <div className="relative overflow-hidden border border-line bg-raised">
                <img
                  src="/media/self.jpg"
                  alt="Roman Marach"
                  loading="lazy"
                  className="block aspect-[4/5] w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              </div>
            </div>

            <div className="panel p-7">
              <span className="eyebrow mb-5">Education</span>
              <div className="mt-4 font-mono text-[10px] tracking-[0.2em] text-gold-dim">
                CLASS OF 2026
              </div>
              <div className="mt-2 font-display text-xl leading-snug text-ivory">
                New Jersey Institute of Technology
              </div>
              <div className="mt-1.5 text-[13px] text-stone">
                B.S. Computer Science
              </div>
            </div>

            <div className="panel p-7">
              <span className="eyebrow mb-5">Interests</span>
              <div className="mt-4 flex flex-wrap gap-2">
                {interests.map((i) => (
                  <span key={i} className="chip">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default AboutPage;
