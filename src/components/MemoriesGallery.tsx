import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Eye, Images, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { birthdayConfig } from '../config/birthday'

export function MemoriesGallery() {
  const [selected, setSelected] = useState<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const reducedMotion = useReducedMotion()
  const items = birthdayConfig.gallery

  const close = () => setSelected(null)
  const previous = () =>
    setSelected((current) =>
      current === null ? null : (current - 1 + items.length) % items.length,
    )
  const next = () =>
    setSelected((current) => (current === null ? null : (current + 1) % items.length))

  useEffect(() => {
    if (selected === null) return
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') previous()
      if (event.key === 'ArrowRight') next()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected, items.length])

  const activeItem = selected === null ? null : items[selected]

  return (
    <section className="section" id="memories" aria-labelledby="memories-title">
      <div className="shell">
        <div className="gallery__head">
          <div className="gallery__head-copy">
            <p className="eyebrow">A little gallery</p>
            <h2 className="section-heading" id="memories-title">
              Little Moments, <em>Big Smiles</em>
            </h2>
            <p className="section-copy">
              A few soft little frames, waiting to be filled with moments worth
              keeping. Some memories deserve their own little corner of the world.
            </p>
          </div>

          <div className="gallery__head-aside">
            <span className="gallery__count">
              {String(items.length).padStart(2, '0')} little frames
            </span>
            <span className="gallery__hint">
              <Images size={12} aria-hidden="true" />
              Made to hold your favorite moments
            </span>
          </div>
        </div>

        {items.length === 0 ? (
          <p className="section-copy">
            Your little gallery is waiting for its first photo.
          </p>
        ) : (
          <div className="gallery-grid">
            {items.map((item, index) => {
              const shape =
                index % 3 === 0 ? 'tall' : index % 3 === 1 ? 'square' : 'portrait'

              return (
                <motion.div
                  key={`${item.src}-${index}`}
                  className="polaroid-wrap"
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 28, rotate: item.tilt }
                  }
                  whileInView={{ opacity: 1, y: 0, rotate: item.tilt }}
                  whileHover={
                    reducedMotion ? undefined : { rotate: 0, y: -6, transition: { duration: 0.4 } }
                  }
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.button
                    type="button"
                    className={`polaroid polaroid--${shape}`}
                    onClick={() => setSelected(index)}
                    aria-label={`Open photo ${index + 1}: ${item.caption}`}
                    whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                  >
                    <span className="polaroid__tape" aria-hidden="true" />
                    <span className="polaroid__image">
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        width={800}
                        height={1000}
                      />
                    </span>
                    <span className="polaroid__caption">{item.caption}</span>
                    {item.note && <span className="polaroid__note">{item.note}</span>}
                    <span className="polaroid__view" aria-hidden="true">
                      <Eye size={13} />
                    </span>
                  </motion.button>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeItem && selected !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Photo ${selected + 1} of ${items.length}: ${activeItem.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => {
              if (event.currentTarget === event.target) close()
            }}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="lightbox__close"
              onClick={close}
              aria-label="Close photo"
            >
              <X size={18} aria-hidden="true" />
            </button>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox__arrow lightbox__arrow--prev"
                  onClick={previous}
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lightbox__arrow lightbox__arrow--next"
                  onClick={next}
                  aria-label="Next photo"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </>
            )}

            <motion.div
              className="lightbox__card"
              key={selected}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="lightbox__image">
                <img src={activeItem.src} alt={activeItem.alt} />
              </div>
              <div className="lightbox__footer">
                <div>
                  <p className="lightbox__caption">{activeItem.caption}</p>
                  {activeItem.note && (
                    <p className="lightbox__note">{activeItem.note}</p>
                  )}
                </div>
                <span className="lightbox__count">
                  {String(selected + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
