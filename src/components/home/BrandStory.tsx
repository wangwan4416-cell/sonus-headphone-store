import { motion } from 'framer-motion'
import { placeholderImages } from '../../data/images'

export default function BrandStory() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">Our Philosophy</p>
            <h2 className="text-3xl md:text-4xl font-light mb-6 leading-tight">
              声音不仅被聆听，<br /><span className="text-gold">更被感受。</span>
            </h2>
            <p className="text-dark-muted leading-relaxed mb-4">
              SONUS 诞生于对声音的痴迷。我们的声学工程师和工业设计师并肩工作，将尖端声学技术融入优雅的产品之中。每一副耳机都经过数百小时的调音，只为呈现音乐本来的面貌。
            </p>
            <p className="text-dark-muted leading-relaxed">
              从驱动单元到耳罩材质，每一个细节都经过精心考量。我们不追求夸张的音染，而是致力于忠实还原录音室中的每一个音符，让您与艺术家之间没有任何阻隔。
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img src={placeholderImages.brandStory} alt="SONUS 工艺" className="w-full h-auto grayscale" />
            <div className="absolute -bottom-6 -left-6 w-48 h-48 border border-gold/30 hidden lg:block" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
