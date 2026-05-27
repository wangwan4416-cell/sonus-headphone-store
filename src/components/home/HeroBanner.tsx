import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '../ui'
import { placeholderImages } from '../../data/images'

const slides = [
  { image: placeholderImages.hero[0], title: '感受声音的艺术', subtitle: 'Aurum X1 旗舰平板磁性耳机', link: '/products/aurum-x1' },
  { image: placeholderImages.hero[1], title: '安静，从未如此强大', subtitle: 'Sonus Pro 自适应降噪', link: '/products/sonus-pro' },
  { image: placeholderImages.hero[2], title: '为运动而生', subtitle: 'Aura Sport 真无线运动耳机', link: '/products/aura-sport' },
]

export default function HeroBanner() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c + 1) % slides.length), 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-dark/30" />

      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <motion.div
            key={`text-${current}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">2026 Collection</p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-wide mb-4">
              {slides[current].title}
            </h1>
            <p className="text-lg md:text-xl text-dark-muted mb-8 max-w-lg">
              {slides[current].subtitle}
            </p>
            <Link to={slides[current].link}>
              <Button variant="primary" size="lg">探索产品</Button>
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === current ? 'bg-gold w-8' : 'bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
