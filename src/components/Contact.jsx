import { profile } from '../data.js'
import Section from './Section.jsx'

export default function Contact() {
  return (
    <Section id="contact" title="Let’s work together">
      <div className="contact">
        <p>
          I’m open to junior full stack roles. If you have an opening or want to talk about a project,
          send me a message.
        </p>
        <div className="contact-links">
          <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn btn-ghost" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
      <footer className="footer">© {new Date().getFullYear()} {profile.name}. Built with React.</footer>
    </Section>
  )
}
