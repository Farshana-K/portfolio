import { motion } from 'framer-motion'
import { skills } from '../data.js'
import Section from './Section.jsx'

const all = skills.flatMap((g) => g.items)

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...all, ...all].map((s, i) => <span key={i}>{s}</span>)}
        </div>
      </div>
      <div className="skill-grid">
        {skills.map((g, i) => (
          <motion.div
            key={g.group}
            className="skill-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: (i % 4) * 0.07 }}
          >
            <h3>{g.group}</h3>
            <ul>{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
