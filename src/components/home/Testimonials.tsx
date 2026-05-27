import { motion } from 'framer-motion'
import { reviews } from '../../data/reviews'
import { IoStar } from 'react-icons/io5'

const topReviews = reviews.filter(r => r.rating >= 5).slice(0, 3)

export default function Testimonials() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-light">用户之声</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {topReviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-dark-card border border-dark-border p-8"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <IoStar key={j} size={16} className={j < review.rating ? 'text-gold' : 'text-dark-border'} />
                ))}
              </div>
              <p className="text-dark-muted leading-relaxed mb-6 text-sm">{review.content}</p>
              <div>
                <p className="text-white font-medium text-sm">{review.userName}</p>
                <p className="text-dark-muted text-xs mt-1">{review.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
