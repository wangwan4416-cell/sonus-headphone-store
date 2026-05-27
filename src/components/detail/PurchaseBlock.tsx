import { useState } from 'react'
import type { Product } from '../../data/products'
import { useCartStore } from '../../store/cartStore'
import { useUIStore } from '../../store/uiStore'
import { Button, QuantitySelector } from '../ui'

interface Props { product: Product }

export default function PurchaseBlock({ product }: Props) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore(s => s.addItem)
  const addToast = useUIStore(s => s.addToast)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addItem(product, selectedColor)
    addToast(`已将 ${product.name} 加入购物车`, 'success')
    setQuantity(1)
  }

  return (
    <div className="bg-dark-card border border-dark-border p-6 sticky top-20">
      <div className="flex items-baseline gap-3 mb-6">
        <span className="text-3xl font-light text-gold">¥{product.price.toLocaleString()}</span>
        {product.originalPrice && (
          <span className="text-dark-muted line-through">¥{product.originalPrice.toLocaleString()}</span>
        )}
      </div>

      <div className="mb-6">
        <p className="text-xs text-dark-muted uppercase tracking-wide mb-3">颜色: <span className="text-white">{selectedColor}</span></p>
        <div className="flex gap-2">
          {product.colors.map(color => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`px-4 py-2 text-sm border transition-colors ${color === selectedColor ? 'border-gold text-gold' : 'border-dark-border text-dark-muted hover:text-white'}`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <p className="text-xs text-dark-muted uppercase tracking-wide mb-3">数量</p>
        <QuantitySelector quantity={quantity} onChange={setQuantity} />
      </div>

      <Button variant="primary" size="lg" onClick={handleAddToCart} className="w-full mb-3">加入购物车</Button>
      <Button variant="outline" size="lg" className="w-full">立即购买</Button>

      <div className="mt-6 pt-6 border-t border-dark-border">
        <ul className="space-y-2">
          {product.features.map(f => (
            <li key={f} className="text-dark-muted text-xs flex items-center gap-2">
              <span className="w-1 h-1 bg-gold rounded-full flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
