import { Link } from 'react-router-dom'
import { navLinks, contactLinks } from '../data/content'

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="section-shell grid grid-cols-1 gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="mb-4 font-display text-2xl text-ivory">
            Roman <em className="italic text-gold">Marach</em>
          </div>
          <p className="max-w-[320px] text-sm leading-7 text-stone">
            Software developer building practical AI, automation, and web
            products — turning messy information into clean, usable software.
          </p>
        </div>

        <div>
          <span className="eyebrow mb-6">Pages</span>
          <ul className="m-0 mt-5 list-none space-y-3 p-0">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-stone no-underline transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <span className="eyebrow mb-6">Elsewhere</span>
          <ul className="m-0 mt-5 list-none space-y-3 p-0">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-stone no-underline transition-colors hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="section-shell flex flex-col items-start justify-between gap-2 py-6 font-mono text-[10px] uppercase tracking-[0.2em] text-stone/60 sm:flex-row sm:items-center">
          <span>&copy; 2026 Roman Marach</span>
          <span>Built with React &amp; intent</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
