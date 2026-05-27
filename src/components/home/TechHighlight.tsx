import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '../ui'
import { techSections } from '../../data/tech'
import { placeholderImages } from '../../data/images'

const highlight = techSections[0]

export default function TechHighlight() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${placeholderImages.technology})` }} />
      <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">Technology</p>
            <h2 className="text-3xl md:text-4xl font-light mb-6">{highlight.title}</h2>
            <p className="text-dark-muted leading-relaxed mb-8">{highlight.description.slice(0, 200)}...</p>
            <Link to="/technology"><Button variant="outline">探索声学技术</Button></Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
