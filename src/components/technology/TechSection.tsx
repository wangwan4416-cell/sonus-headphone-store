import { motion } from 'framer-motion'
import type { TechSection as TechSectionType } from '../../data/tech'

interface Props {
  section: TechSectionType
  index: number
}

export default function TechSection({ section, index }: Props) {
  const isEven = index % 2 === 0
  return (
    <div className={`grid lg:grid-cols-2 gap-12 items-center`}>
      <motion.div
        initial={{ opacity: 0, x: isEven ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-gold text-sm tracking-[0.2em] uppercase mb-3">
          {String(index + 1).padStart(2, '0')}
        </p>
        <h2 className="text-2xl md:text-3xl font-light mb-4">{section.title}</h2>
        <p className="text-dark-muted leading-relaxed mb-8">{section.description}</p>
        <div className="space-y-5">
          {section.features.map(f => (
            <div key={f.title} className="border-l-2 border-gold/30 pl-4">
              <h4 className="text-white text-sm font-medium mb-1">{f.title}</h4>
              <p className="text-dark-muted text-sm">{f.content}</p>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: isEven ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-dark-card border border-dark-border aspect-square flex items-center justify-center"
      >
        <p className="text-dark-muted text-sm">技术示意图</p>
      </motion.div>
    </div>
  )
}
