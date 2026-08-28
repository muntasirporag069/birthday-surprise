import { motion } from 'framer-motion'
import { birthday } from '../data/birthday.js'
import './Letter.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Letter() {
  const { letter, nickname } = birthday
  const heading = letter.heading.replace('{nickname}', nickname)

  return (
    <section className="section letter" id="letter">
      <div className="letter__paper-inner">
        <motion.span
          className="letter__eyebrow"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {heading}
        </motion.span>

        <motion.h2
          className="letter__title"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
        >
          {letter.title.split('\n').map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </motion.h2>

        <div className="letter__body">
          {letter.paragraphs.map((paragraph, i) => (
            <motion.p
              key={paragraph.slice(0, 24) + i}
              className="letter__paragraph"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.div
          className="letter__signature"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        >
          <p className="letter__signature-main">{letter.signature}</p>
          <p className="letter__signature-sub">{letter.signatureSub}</p>
        </motion.div>
      </div>
    </section>
  )
}
