import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { about, stats } from '../data.js'
import Section from './Section.jsx'

function Counter({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const m = String(value).match(/^(\d+)(.*)$/)
  const [n, setN] = useState(m ? 0 : value)
  useEffect(() => {
    if (!inView || !m) return
    const c = animate(0, parseInt(m[1], 10), { duration: 1.4, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView])
  return <span ref={ref}>{m ? `${n}${m[2]}` : value}</span>
}

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="about">
        <div className="about-text">
          {about.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <strong><Counter value={s.value} /></strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
