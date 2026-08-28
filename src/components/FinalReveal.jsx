import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import Starfield from './Starfield.jsx'
import { birthday } from '../data/birthday.js'
import './FinalReveal.css'

const EASE = [0.22, 1, 0.36, 1]

export default function FinalReveal() {
  const { final, name } = birthday
  const signOff = final.signOff.replace('{name}', name)

  return (
    <section className="section final" id="final">
      <Starfield count={90} seed={44} drift />
      <div className="final__glow" aria-hidden="true" />

      <div className="section__inner final__inner">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE }}
        >
          {final.kicker}
        </motion.p>

        <motion.h2
          className="final__title"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
        >
          {final.line1}
          <br />
          {final.line2}
        </motion.h2>

        <motion.div
          className="final__birthday"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE, delay: 0.45 }}
        >
          <span>{final.happyBirthday}</span>
          <Heart size={20} strokeWidth={1.6} className="final__heart-icon" />
        </motion.div>

        <motion.p
          className="final__signoff"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE, delay: 0.7 }}
        >
          {signOff}
        </motion.p>
      </div>
    </section>
  )
}
