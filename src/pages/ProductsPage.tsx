import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { products } from '../data/products'
import SearchBar from '../components/products/SearchBar'
import FilterBar from '../components/products/FilterBar'
import ProductGrid from '../components/products/ProductGrid'

export default function ProductsPage() {
  const [searchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all')
  const [sortBy, setSortBy] = useState('default')

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">Products</p>
          <h1 className="text-3xl md:text-4xl font-light">全部产品</h1>
        </motion.div>

        <div className="space-y-6 mb-10">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <FilterBar
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>

        <ProductGrid
          products={products}
          searchQuery={searchQuery}
          activeCategory={activeCategory}
          sortBy={sortBy}
        />
      </div>
    </div>
  )
}
