import { motion } from 'framer-motion'
import { techSections } from '../data/tech'
import TechSection from '../components/technology/TechSection'
import ComparisonTable from '../components/technology/ComparisonTable'

export default function TechnologyPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">Technology</p>
          <h1 className="text-3xl md:text-5xl font-light mb-4">声学技术</h1>
          <p className="text-dark-muted max-w-2xl">
            每一项技术都源于对声音的极致追求。探索 SONUS 背后驱动卓越音质的核心科技。
          </p>
        </motion.div>

        <div className="space-y-32 mb-24">
          {techSections.map((section, i) => (
            <TechSection key={section.id} section={section} index={i} />
          ))}
        </div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-light mb-8">旗舰产品对比</h2>
          <ComparisonTable />
        </motion.section>
      </div>
    </div>
  )
}
