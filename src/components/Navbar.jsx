import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '../data/content'

function Navbar() {
  const [open, setOpen] = useState(false)

  const desktopLink = ({ isActive }) =>
    `relative px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.2em] no-underline transition-colors duration-300 ${
      isActive ? 'text-gold' : 'text-stone hover:text-ivory'
    }`

  const mobileLink = ({ isActive }) =>
    `flex items-center justify-between border-b border-line px-1 py-4 font-display text-2xl no-underline transition-colors ${
      isActive ? 'text-gold italic' : 'text-ivory'
    }`

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.21, 0.6, 0.35, 1] }}
      className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-xl"
    >
      <nav className="section-shell flex h-[72px] items-center justify-between">
        <NavLink
          to="/"
          onClick={() => setOpen(false)}
          className="font-display text-lg tracking-wide text-ivory no-underline"
        >
          Roman&nbsp;<em className="italic text-gold">Marach</em>
        </NavLink>

        {/* desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={desktopLink}>
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute inset-x-4 -bottom-px h-px bg-gold transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-outline ml-5 !px-5 !py-2.5">
            Get in Touch
          </Link>
        </div>

        {/* mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-line bg-transparent md:hidden"
        >
          <span
            className={`block h-px w-4 bg-gold transition-transform duration-300 ${
              open ? 'translate-y-[3px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-px w-4 bg-gold transition-transform duration-300 ${
              open ? '-translate-y-[3px] -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.21, 0.6, 0.35, 1] }}
            className="overflow-hidden border-t border-line bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <div className="section-shell flex flex-col py-4 pb-8">
              {navLinks.map((link, i) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={mobileLink}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-gold-dim">
                    0{i + 1}
                  </span>
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar
