import { motion } from 'framer-motion'
import { education } from '../data.js'
import Section from './Section.jsx'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="timeline">
        {education.map((e, i) => (
          <motion.div
            key={e.title}
            className="tl-item"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.1 }}
          >
            <span className="tl-dot" />
            <time>{e.period}</time>
            <h3>{e.title}</h3>
            <p className="place">{e.place}</p>
            {e.note && <p>{e.note}</p>}
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
