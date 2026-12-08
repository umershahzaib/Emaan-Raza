import { ArrowUp, Heart } from 'lucide-react'
import { birthdayConfig } from '../config/birthday'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <a className="site-footer__brand" href="#hero" aria-label="Back to the top">
          <span className="nav-brand__mark" aria-hidden="true">
            E
          </span>
          A Little World of {birthdayConfig.name}
        </a>

        <p className="site-footer__note">
          Made with <Heart size={11} fill="currentColor" aria-hidden="true" /> for
          your birthday · 14 December
        </p>

        <a className="site-footer__top" href="#hero">
          Back to top
          <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
