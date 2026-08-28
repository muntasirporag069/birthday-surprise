import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Starfield from './Starfield.jsx'
import { birthday } from '../data/birthday.js'
import './Constellation.css'

const EASE = [0.22, 1, 0.36, 1]

// Fixed positions (in a 0-800 x 0-460 coordinate space) so the connecting
// lines always read as a deliberate little constellation, at any viewport.
const POSITIONS = [
  { x: 90, y: 340 },
  { x: 190, y: 180 },
  { x: 330, y: 250 },
  { x: 420, y: 90 },
  { x: 520, y: 200 },
  { x: 610, y: 120 },
  { x: 700, y: 260 },
  { x: 630, y: 380 },
]

export default function Constellation() {
  const { constellation } = birthday
  const stars = constellation.stars.slice(0, 8)
  const [active, setActive] = useState(null)
  const [found, setFound] = useState(() => new Set())

  const handleSelect = (index) => {
    setActive(index)
    setFound((prev) => new Set(prev).add(index))
  }

  const pathD = POSITIONS.slice(0, stars.length)
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ')

  return (
    <section className="section constellation" id="constellation">
      <Starfield count={130} seed={21} drift />

      <div className="section__inner">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {constellation.eyebrow}
        </motion.p>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
        >
          {constellation.title.split('\n').map((line) => (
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
          {constellation.subtitle.split('\n').map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </motion.p>

        <p className="constellation__progress" aria-live="polite">
          {found.size} of {stars.length} stars found
        </p>

        <div className="constellation__stage">
          <svg
            className="constellation__svg"
            viewBox="0 0 800 460"
            preserveAspectRatio="xMidYMid meet"
            role="group"
            aria-label="An interactive constellation. Select each star to reveal a message."
          >
            <path className="constellation__line" d={pathD} fill="none" />
            {stars.map((star, i) => {
              const pos = POSITIONS[i]
              const isFound = found.has(i)
              const isActive = active === i
              return (
                <g key={star.label} transform={`translate(${pos.x}, ${pos.y})`}>
                  {isActive && (
                    <circle className="constellation__pulse" r="26" />
                  )}
                  <circle
                    className={`constellation__glow ${isFound ? 'is-found' : ''}`}
                    r="18"
                  />
                  <circle
                    role="button"
                    tabIndex={0}
                    aria-label={`Star ${i + 1}: ${star.label}`}
                    className={`constellation__star ${isFound ? 'is-found' : ''} ${isActive ? 'is-active' : ''}`}
                    r="6.5"
                    onClick={() => handleSelect(i)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleSelect(i)
                      }
                    }}
                  />
                </g>
              )
            })}
          </svg>
        </div>

        <div className="constellation__message-slot">
          <AnimatePresence mode="wait">
            {active !== null && (
              <motion.div
                key={active}
                className="constellation__message glass-card"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <span className="constellation__message-label">{stars[active].label}</span>
                <p className="constellation__message-text">{stars[active].message}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
