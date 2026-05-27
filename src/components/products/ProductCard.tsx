import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { IoStar } from 'react-icons/io5'
import type { Product } from '../../data/products'
import { getProductImage } from '../../data/images'
import Badge from '../ui/Badge'

interface Props {
  product: Product
  index: number
}

export default function ProductCard({ product, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link to={`/products/${product.id}`} className="group block">
        <div className="bg-dark border border-dark-border overflow-hidden mb-4 relative">
          <img src={getProductImage(product.id)} alt={product.name} className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute top-3 left-3 flex gap-2">
            {product.isNew && <Badge variant="new">新品</Badge>}
            {product.isBestseller && <Badge variant="gold">热销</Badge>}
          </div>
        </div>
        <p className="text-dark-muted text-xs tracking-widest uppercase mb-1">{product.category}</p>
        <h3 className="text-lg font-medium mb-1 group-hover:text-gold transition-colors">{product.name}</h3>
        <p className="text-dark-muted text-sm mb-2 line-clamp-2">{product.tagline}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-gold font-semibold">¥{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-dark-muted text-sm line-through">¥{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <IoStar className="text-gold" size={14} />
            <span className="text-dark-muted text-sm">{product.rating}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
