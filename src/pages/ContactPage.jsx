import { useState } from "react";
import { motion } from "framer-motion";

const EMAIL = "romanmarach@ymail.com";

const fade = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
};

function ContactPage() {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = `${data.get("firstName")} ${data.get("lastName")}`.trim();
    const subject = `${data.get("topic")} - from ${name || "portfolio visitor"}`;
    const body = `From: ${name}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;

    setMessage(
      `Opening your mail app. If nothing opens, email ${EMAIL} directly.`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <section className="phead wrap wrap--narrow contact-head">
        <motion.div {...fade}>
          <p className="eyebrow">Contact</p>
          <h1>Say hello</h1>
          <p className="lede">
            Reach out for software roles, freelance builds, or collaboration on
            practical AI, automation, and web products.
          </p>
        </motion.div>
      </section>

      <section className="wrap wrap--narrow contact-grid">
        <motion.div {...fade}>
          <h2>Direct lines</h2>
          <ul className="channels">
            <li>
              <a href={`mailto:${EMAIL}`}>
                <span className="channels__k">Email</span>
                <span className="channels__v">{EMAIL}</span>
              </a>
            </li>
            <li>
              <a
                href="https://github.com/romanmarach"
                target="_blank"
                rel="noreferrer"
              >
                <span className="channels__k">GitHub</span>
                <span className="channels__v">github.com/romanmarach</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/roman1191/"
                target="_blank"
                rel="noreferrer"
              >
                <span className="channels__k">LinkedIn</span>
                <span className="channels__v">linkedin.com/in/roman1191/</span>
              </a>
            </li>
            <li>
              <a
                href="/resume/Full_Stack_Dev_Roman_Marach.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <span className="channels__k">Resume</span>
                <span className="channels__v">PDF</span>
              </a>
            </li>
          </ul>

          <ul className="fact-list">
            <li>
              <span>Looking for</span>
              <span>Software roles, freelance builds</span>
            </li>
            <li>
              <span>Focus</span>
              <span>AI, automation, web products</span>
            </li>
            <li>
              <span>Education</span>
              <span>NJIT Computer Science, 2026</span>
            </li>
          </ul>
        </motion.div>

        <motion.form
          {...fade}
          transition={{ ...fade.transition, delay: 0.08 }}
          className="form"
          onSubmit={handleSubmit}
        >
          <div className="field__row">
            <div className="field">
              <label htmlFor="firstName">First name</label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                required
                placeholder="First name"
              />
            </div>
            <div className="field">
              <label htmlFor="lastName">Last name</label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                required
                placeholder="Last name"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
            />
          </div>

          <div className="field">
            <label htmlFor="topic">Topic</label>
            <select id="topic" name="topic" defaultValue="Software role">
              <option>Software role</option>
              <option>Freelance build</option>
              <option>Project collaboration</option>
              <option>Something else</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              required
              placeholder="Tell me what you are building or hiring for."
            />
          </div>

          <div className="form__foot">
            <button className="btn" type="submit">
              Send message <span className="btn__arrow">-&gt;</span>
            </button>
            <p className="form__note">
              Your message goes straight to my inbox.
            </p>
          </div>

          {message ? (
            <p className="form__msg" role="status">
              {message}
            </p>
          ) : null}
        </motion.form>
      </section>
    </>
  );
}

export default ContactPage;
