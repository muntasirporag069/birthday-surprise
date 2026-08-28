import { motion } from 'framer-motion'
import { birthday } from '../data/birthday.js'
import './Reasons.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Reasons() {
  const { reasons } = birthday

  return (
    <section className="section reasons" id="reasons">
      <div className="section__inner">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {reasons.eyebrow}
        </motion.p>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
        >
          {reasons.title.split('\n').map((line) => (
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
          {reasons.subtitle}
        </motion.p>

        <ul className="reasons__list">
          {reasons.items.map((reason, i) => (
            <motion.li
              key={reason}
              className="reasons__item"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: EASE, delay: (i % 3) * 0.1 }}
            >
              <span className="reasons__number">{String(i + 1).padStart(2, '0')}</span>
              <p className="reasons__text">{reason}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
