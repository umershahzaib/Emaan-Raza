import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Sparkles, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { birthdayConfig } from '../config/birthday'

const links = [
  { id: 'hero', label: 'Home' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'memories', label: 'Moments' },
  { id: 'cake', label: 'The Cake' },
  { id: 'letter', label: 'Your Letter' },
  { id: 'celebration', label: 'Celebrate' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 18)
      const marker = window.scrollY + window.innerHeight * 0.34
      let current = 'hero'
      links.forEach((link) => {
        const element = document.getElementById(link.id)
        if (element && element.offsetTop <= marker) current = link.id
      })
      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      <nav className={`site-nav ${scrolled ? 'is-scrolled' : ''}`} aria-label="Main navigation">
        <a className="nav-brand" href="#hero" aria-label="A Little World of Emaan, back to top">
          <span className="nav-brand__mark" aria-hidden="true">
            E
          </span>
          <span>Emaan&apos;s little world</span>
        </a>

        <div className="nav-links">
          {links.map((link) => (
            <a
              key={link.id}
              className={`nav-link ${active === link.id ? 'is-active' : ''}`}
              href={`#${link.id}`}
              aria-current={active === link.id ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a className="nav-cta" href="#cake">
          <Sparkles size={12} aria-hidden="true" />
          Make a wish
        </a>

        <button
          type="button"
          className="icon-btn nav-menu-btn"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <Menu size={18} aria-hidden="true" />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 6%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="icon-btn mobile-menu__close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={19} aria-hidden="true" />
            </button>

            <div className="mobile-menu__links">
              {links.map((link, index) => (
                <motion.a
                  key={link.id}
                  className="mobile-menu__link"
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: 22 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + index * 0.045, duration: 0.45 }}
                >
                  <span>0{index + 1}</span>
                  {link.label}
                </motion.a>
              ))}
            </div>

            <p className="mobile-menu__footer">
              A little world for {birthdayConfig.name} 🎀
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
