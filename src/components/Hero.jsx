import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data.js'
import Tilt from './Tilt.jsx'

function Typer({ words }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[i]
    const t = setTimeout(
      () => {
        if (!del) {
          setText(word.slice(0, text.length + 1))
          if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1200)
        } else {
          setText(word.slice(0, text.length - 1))
          if (text.length - 1 === 0) { setDel(false); setI((i + 1) % words.length) }
        }
      },
      del ? 35 : 75,
    )
    return () => clearTimeout(t)
  }, [text, del, i, words])
  return <span className="typer">{text}<i className="caret" /></span>
}

const letters = profile.name.split('')

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-copy">
        <motion.p className="hello" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          Hi, I’m
        </motion.p>
        <h1 aria-label={profile.name}>
          {letters.map((c, k) => (
            <motion.span
              key={k}
              aria-hidden="true"
              className="letter"
              initial={{ opacity: 0, y: 60, rotateX: -80 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.2 + k * 0.05, type: 'spring', stiffness: 120, damping: 14 }}
            >
              {c === ' ' ? '\u00A0' : c}
            </motion.span>
          ))}
        </h1>
        <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          <Typer words={profile.roles} />
        </motion.h2>
        <motion.p className="lead" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
          {profile.tagline}
        </motion.p>
        <motion.div className="cta" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}>
          <a className="btn" href="#projects">View my projects</a>
          <a className="btn btn-ghost" href={profile.resume} download>Download resume</a>
        </motion.div>
        <motion.div className="socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
        </motion.div>
      </div>

      <motion.div className="hero-card" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.9 }}>
        <Tilt max={12}>
          <div className="term">
            <div className="term-bar"><i /><i /><i /><span>farshana.ts</span></div>
<pre><code>
<b className="k">const</b> <b className="v">farshana</b> = {'{'}{'\n'}
{'  '}role: <b className="s">'Full Stack Developer'</b>,{'\n'}
{'  '}stack: [<b className="s">'React'</b>, <b className="s">'TypeScript'</b>,{'\n'}
{'           '}<b className="s">'Node.js'</b>, <b className="s">'MongoDB'</b>],{'\n'}
{'  '}ai: <b className="s">'LangChain + Agents'</b>,{'\n'}
{'  '}architecture: <b className="s">'Clean + SOLID'</b>,{'\n'}
{'  '}openToWork: <b className="n">true</b>,{'\n'}
{'}'};
</code></pre>
          </div>
        </Tilt>
        <span className="chip c1">React</span>
        <span className="chip c2">Node.js</span>
        <span className="chip c3">MongoDB</span>
        <span className="chip c4">TypeScript</span>
      </motion.div>

      <a className="scroll" href="#about" aria-label="Scroll to about"><span /></a>
    </section>
  )
}
