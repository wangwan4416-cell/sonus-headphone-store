import { categories } from '../../data/products'

interface Props {
  activeCategory: string
  onCategoryChange: (cat: string) => void
  sortBy: string
  onSortChange: (sort: string) => void
}

export default function FilterBar({ activeCategory, onCategoryChange, sortBy, onSortChange }: Props) {
  return (
    <div className="flex flex-col sm:flex-row justify-between gap-4">
      <div className="flex gap-2 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`px-4 py-2 text-sm uppercase tracking-wide transition-colors ${
              activeCategory === cat.id
                ? 'bg-gold text-dark'
                : 'bg-dark-card text-dark-muted hover:text-white border border-dark-border'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>
      <select
        value={sortBy}
        onChange={e => onSortChange(e.target.value)}
        className="bg-dark-card border border-dark-border px-4 py-2 text-sm text-white focus:outline-none focus:border-gold/50"
      >
        <option value="default">默认排序</option>
        <option value="price-asc">价格从低到高</option>
        <option value="price-desc">价格从高到低</option>
        <option value="rating">评分最高</option>
        <option value="newest">最新上架</option>
      </select>
    </div>
  )
}
