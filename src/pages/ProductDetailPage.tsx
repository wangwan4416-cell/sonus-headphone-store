import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { products } from '../data/products'
import ImageGallery from '../components/detail/ImageGallery'
import SpecsTable from '../components/detail/SpecsTable'
import FrequencyChart from '../components/detail/FrequencyChart'
import ReviewList from '../components/detail/ReviewList'
import PurchaseBlock from '../components/detail/PurchaseBlock'
import { IoStar, IoChevronBack } from 'react-icons/io5'

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const product = products.find(p => p.id === id)

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center">
        <p className="text-dark-muted text-lg mb-4">产品未找到</p>
        <Link to="/products" className="text-gold hover:text-gold-light">返回产品列表</Link>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <Link to="/products" className="inline-flex items-center gap-1 text-dark-muted hover:text-gold text-sm mb-8 transition-colors">
          <IoChevronBack size={16} />返回产品列表
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid lg:grid-cols-2 gap-12 mb-20">
          <ImageGallery productId={product.id} productName={product.name} />
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IoStar key={i} size={14} className={i < Math.round(product.rating) ? 'text-gold' : 'text-dark-border'} />
                ))}
              </div>
              <span className="text-dark-muted text-sm">{product.rating} ({product.reviewCount} 条评价)</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-light mb-2">{product.name}</h1>
            <p className="text-lg text-dark-muted mb-6">{product.tagline}</p>
            <p className="text-dark-muted leading-relaxed mb-8">{product.description}</p>
            <div className="space-y-4 mb-8">
              {product.highlights.map(h => (
                <div key={h.title}>
                  <h4 className="text-white text-sm font-medium mb-1">{h.title}</h4>
                  <p className="text-dark-muted text-sm">{h.content}</p>
                </div>
              ))}
            </div>
            <PurchaseBlock product={product} />
          </div>
        </motion.div>

        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
          <h2 className="text-2xl font-light mb-8">技术规格</h2>
          <SpecsTable specs={product.specs} />
        </motion.section>

        {product.frequencyResponse.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
            <h2 className="text-2xl font-light mb-8">频率响应</h2>
            <FrequencyChart data={product.frequencyResponse} />
          </motion.section>
        )}

        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl font-light mb-8">用户评价 ({product.reviewCount})</h2>
          <ReviewList productId={product.id} />
        </motion.section>
      </div>
    </div>
  )
}
