import { useState } from "react";
import { contactLinks } from "../data/content";
import Reveal from "../components/Reveal";

function ContactPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = `${form.firstName} ${form.lastName}`.trim();
    const subject = encodeURIComponent(
      `Portfolio inquiry${name ? ` — ${name}` : ""}`
    );
    const body = encodeURIComponent(
      `${form.message}${name ? `\n\n— ${name}` : ""}${
        form.email ? `\n${form.email}` : ""
      }`
    );
    window.location.href = `mailto:romanmarach@ymail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section-shell pb-24 pt-16 md:pb-32 md:pt-20">
      <Reveal>
        <div className="mb-14 border-b border-line pb-10 md:mb-20">
          <span className="eyebrow mb-5">Contact</span>
          <h1 className="display-em m-0 max-w-[640px] font-display text-[clamp(38px,5.5vw,62px)] font-medium leading-[1.05] text-ivory">
            Let&rsquo;s build something <em>real.</em>
          </h1>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <div>
            <p className="m-0 mb-12 max-w-[400px] text-[15px] leading-8 text-stone">
              Open to full-time software engineering roles. Especially
              interested in teams building automation tools, developer
              products, or anything that handles complexity well.
            </p>

            <div className="border-t border-line">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border-b border-line py-6 no-underline transition-colors hover:border-line-strong"
                >
                  <div>
                    <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.25em] text-gold-dim">
                      {link.label}
                    </span>
                    <span className="text-[15px] text-ivory transition-colors group-hover:text-gold-bright">
                      {link.value}
                    </span>
                  </div>
                  <span className="btn-arrow font-display text-xl text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    &rarr;
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="panel p-8 md:p-10">
            <span className="eyebrow mb-8">Or send a message</span>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="form-label" htmlFor="firstName">
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    placeholder="First name"
                    className="form-input"
                    value={form.firstName}
                    onChange={update("firstName")}
                  />
                </div>
                <div>
                  <label className="form-label" htmlFor="lastName">
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    placeholder="Last name"
                    className="form-input"
                    value={form.lastName}
                    onChange={update("lastName")}
                  />
                </div>
              </div>

              <div>
                <label className="form-label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  className="form-input"
                  value={form.email}
                  onChange={update("email")}
                />
              </div>

              <div>
                <label className="form-label" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  placeholder="What are you working on?"
                  className="form-input resize-none"
                  value={form.message}
                  onChange={update("message")}
                />
              </div>

              <button type="submit" className="btn-solid self-start">
                Send Message <span className="btn-arrow">&rarr;</span>
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactPage;
