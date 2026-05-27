import { useMemo } from 'react'
import ProductCard from './ProductCard'
import type { Product } from '../../data/products'

interface Props {
  products: Product[]
  searchQuery: string
  activeCategory: string
  sortBy: string
}

export default function ProductGrid({ products, searchQuery, activeCategory, sortBy }: Props) {
  const filtered = useMemo(() => {
    let result = [...products]

    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory)
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    }

    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      case 'rating': result.sort((a, b) => b.rating - a.rating); break
      case 'newest': result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break
    }

    return result
  }, [products, searchQuery, activeCategory, sortBy])

  if (filtered.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-dark-muted text-lg mb-2">未找到匹配的产品</p>
        <p className="text-dark-muted text-sm">尝试调整搜索条件或筛选器</p>
      </div>
    )
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} />
      ))}
    </div>
  )
}
