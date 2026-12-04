import { motion } from 'framer-motion'

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        {title}
      </motion.h2>
      {children}
    </section>
  )
}
