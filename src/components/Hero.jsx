import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Starfield from './Starfield.jsx'
import { birthday } from '../data/birthday.js'
import './Hero.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Hero() {
  const { hero, name } = birthday
  const titleLine2 = hero.titleLine2.replace('{name}', name)

  return (
    <section className="hero" id="hero">
      <Starfield count={70} seed={11} />
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE }}
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
        >
          {hero.titleLine1}
          <br />
          {titleLine2}
        </motion.h1>

        <motion.p
          className="hero__italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE, delay: 0.35 }}
        >
          {hero.italicLine}
        </motion.p>

        <motion.p
          className="hero__body"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE, delay: 0.5 }}
        >
          {hero.body.split('\n').map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </motion.p>

        <motion.div
          className="hero__arrow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.9 }}
          aria-hidden="true"
        >
          <ChevronDown size={20} strokeWidth={1.4} />
        </motion.div>
      </div>

      <p className="hero__footer">{hero.footer}</p>
    </section>
  )
}
