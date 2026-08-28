import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ImageOff, Plus, X } from 'lucide-react'
import { birthday } from '../data/birthday.js'
import './Memories.css'

const EASE = [0.22, 1, 0.36, 1]

function MemoryImage({ src, alt }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className="memory-image memory-image--placeholder" role="img" aria-label={alt}>
        <ImageOff size={22} strokeWidth={1.3} />
      </div>
    )
  }

  return (
    <img
      className="memory-image"
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export default function Memories() {
  const { memories } = birthday
  const [active, setActive] = useState(null)

  return (
    <section className="section memories" id="memories">
      <div className="section__inner">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {memories.eyebrow}
        </motion.p>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
        >
          {memories.title.split('\n').map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        >
          {memories.subtitle}
        </motion.p>

        <div className="memories__grid">
          {memories.items.map((item, i) => (
            <motion.button
              type="button"
              key={item.title}
              className="memory-card glass-card"
              onClick={() => setActive(item)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
            >
              <div className="memory-card__image-wrap">
                <MemoryImage src={item.image} alt={item.title} />
                <span className="memory-card__expand" aria-hidden="true">
                  <Plus size={15} strokeWidth={1.8} />
                </span>
              </div>
              <div className="memory-card__body">
                <span className="memory-card__number">{item.number}</span>
                <span className="memory-card__date">{item.date}</span>
                <h3 className="memory-card__title">{item.title}</h3>
                <p className="memory-card__text">{item.text}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="memory-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="memory-modal glass-card"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.45, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
            >
              <button
                type="button"
                className="memory-modal__close"
                onClick={() => setActive(null)}
                aria-label="Close"
              >
                <X size={18} strokeWidth={1.6} />
              </button>
              <div className="memory-modal__image-wrap">
                <MemoryImage src={active.image} alt={active.title} />
              </div>
              <div className="memory-modal__body">
                <span className="memory-card__date">{active.date}</span>
                <h3 className="memory-modal__title">{active.title}</h3>
                <p className="memory-modal__text">{active.text}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
