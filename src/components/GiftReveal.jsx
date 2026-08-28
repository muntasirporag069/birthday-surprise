import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Starfield from './Starfield.jsx'
import { birthday } from '../data/birthday.js'
import './GiftReveal.css'

const EASE = [0.22, 1, 0.36, 1]

function useParticles(count = 26) {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        angle: (i / count) * 360 + Math.random() * 20,
        distance: 80 + Math.random() * 140,
        size: 3 + Math.random() * 5,
        delay: Math.random() * 0.15,
        color: i % 3 === 0 ? 'var(--pink)' : i % 3 === 1 ? 'var(--lavender)' : '#fff',
      })),
    [count]
  )
}

export default function GiftReveal() {
  const { gift } = birthday
  const [opened, setOpened] = useState(false)
  const particles = useParticles()

  return (
    <section className="section gift" id="gift">
      <Starfield count={100} seed={33} drift />
      <motion.div
        className="gift__glow"
        aria-hidden="true"
        animate={{ opacity: opened ? 0.9 : 0.4 }}
        transition={{ duration: 1.2, ease: EASE }}
      />

      <div className="section__inner gift__inner">
        {!opened && (
          <>
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              {gift.eyebrow}
            </motion.p>

            <motion.h2
              className="section-title gift__title"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
            >
              {gift.title.split('\n').map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </motion.h2>

            <motion.p
              className="section-subtitle gift__subtitle"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            >
              {gift.subtitle}
            </motion.p>
          </>
        )}

        <div className="gift__stage">
          {opened &&
            particles.map((p) => (
              <motion.span
                key={p.id}
                className="gift__particle"
                style={{ background: p.color, width: p.size, height: p.size }}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{
                  x: Math.cos((p.angle * Math.PI) / 180) * p.distance,
                  y: Math.sin((p.angle * Math.PI) / 180) * p.distance - 40,
                  opacity: 0,
                }}
                transition={{ duration: 1.4, ease: EASE, delay: p.delay }}
              />
            ))}

          <motion.button
            type="button"
            className="gift__box"
            onClick={() => setOpened(true)}
            disabled={opened}
            animate={
              opened
                ? { scale: 1.06, y: -6 }
                : { y: [0, -6, 0] }
            }
            transition={
              opened
                ? { duration: 0.6, ease: EASE }
                : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
            }
            aria-label={opened ? gift.revealTitle : gift.cta}
          >
            <motion.span
              className="gift__lid"
              animate={opened ? { rotateX: -125, y: -14 } : { rotateX: 0, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            />
            <span className="gift__base" />
            <span className="gift__ribbon-v" />
            <span className="gift__ribbon-h" />
            <AnimatePresence>
              {opened && (
                <motion.span
                  className="gift__inner-glow"
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                />
              )}
            </AnimatePresence>
          </motion.button>

          {!opened && <span className="gift__cta-label">{gift.cta}</span>}
        </div>

        <AnimatePresence>
          {opened && (
            <motion.div
              className="gift__reveal-message"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            >
              <span className="eyebrow">{gift.revealTitle}</span>
              <p>{gift.revealMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
