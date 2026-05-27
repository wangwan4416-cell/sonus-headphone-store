import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { products } from '../../data/products'
import { getProductImage } from '../../data/images'
import { Badge, Button } from '../ui'

const featured = products.filter(p => p.isBestseller || p.isNew).slice(0, 3)

export default function FeaturedProducts() {
  return (
    <section className="py-24 bg-dark-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">Featured</p>
          <h2 className="text-3xl md:text-4xl font-light">精选产品</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Link to={`/products/${product.id}`} className="group block">
                <div className="bg-dark border border-dark-border overflow-hidden mb-5 relative">
                  <img src={getProductImage(product.id)} alt={product.name} className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    {product.isNew && <Badge variant="new">新品</Badge>}
                    {product.isBestseller && <Badge variant="gold">热销</Badge>}
                  </div>
                </div>
                <p className="text-dark-muted text-xs tracking-widest uppercase mb-1">{product.category}</p>
                <h3 className="text-lg font-medium mb-1 group-hover:text-gold transition-colors">{product.name}</h3>
                <p className="text-dark-muted text-sm mb-3 line-clamp-2">{product.tagline}</p>
                <div className="flex items-center gap-2">
                  <span className="text-gold font-semibold text-lg">¥{product.price.toLocaleString()}</span>
                  {product.originalPrice && (
                    <span className="text-dark-muted text-sm line-through">¥{product.originalPrice.toLocaleString()}</span>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/products"><Button variant="outline">查看全部产品</Button></Link>
        </div>
      </div>
    </section>
  )
}
