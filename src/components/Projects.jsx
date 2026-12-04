import { motion } from 'framer-motion'
import { projects } from '../data.js'
import Section from './Section.jsx'
import Tilt from './Tilt.jsx'

function Shot({ p }) {
  if (p.image) return <img className="shot-img" src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
  // Placeholder browser mock until a real screenshot is added
  return (
    <div className="mock" style={{ '--h': p.hue }}>
      <div className="mock-bar"><i /><i /><i /></div>
      <div className="mock-body">
        <div className="mock-side"><b /><b /><b /><b /></div>
        <div className="mock-main">
          <b className="w60" /><b className="w90" /><b className="w40" />
          <div className="mock-cards"><b /><b /><b /></div>
        </div>
      </div>
      <span className="mock-title">{p.title}</span>
    </div>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="project-list">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            className={`project ${i % 2 ? 'flip' : ''}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="project-shot">
              <Tilt max={8}><Shot p={p} /></Tilt>
            </div>
            <div className="project-info">
              <p className="kind">{p.kind}</p>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul className="hl">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              <div className="tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
              <div className="links">
                {p.live && <a className="btn btn-small" href={p.live} target="_blank" rel="noreferrer">Live site</a>}
                {p.github && <a className="btn btn-small btn-ghost" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
