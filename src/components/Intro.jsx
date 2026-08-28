import { motion } from 'framer-motion'
import { Heart, ArrowRight } from 'lucide-react'
import Starfield from './Starfield.jsx'
import { birthday } from '../data/birthday.js'
import './Intro.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Intro({ onEnter , onStartMusic  }) {
  const { intro } = birthday

  return (
    <motion.div
      className="intro"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.08,
        filter: 'blur(6px)',
        transition: { duration: 1.1, ease: EASE },
      }}
    >
      <Starfield count={110} seed={3} drift />
      <div className="intro__glow" aria-hidden="true" />

      <motion.div
        className="intro__content"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
      >
        <motion.p
          className="eyebrow intro__eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          {intro.eyebrow}
        </motion.p>

        <motion.div
          className="intro__orb"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.15 }}
        >
          <span className="intro__orb-ring" />
          <Heart className="intro__heart" size={22} strokeWidth={1.6} />
        </motion.div>

        <h1 className="intro__title">{intro.title}</h1>

        <p className="intro__subtitle">
          {intro.subtitle.split('\n').map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </p>

        <motion.button
          type="button"
          className="intro__cta"
          onClick={() => {
  onStartMusic?.()
  onEnter()
}}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <span>{intro.cta}</span>
          <ArrowRight size={16} strokeWidth={1.8} />
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
