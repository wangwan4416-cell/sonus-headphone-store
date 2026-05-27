import { Link } from 'react-router-dom'
import { IoClose } from 'react-icons/io5'
import type { CartItem as CartItemType } from '../../store/cartStore'
import { useCartStore } from '../../store/cartStore'
import { getProductImage } from '../../data/images'
import QuantitySelector from '../ui/QuantitySelector'

export default function CartItem({ item }: { item: CartItemType }) {
  const { removeItem, updateQuantity } = useCartStore()

  return (
    <div className="flex gap-4 py-6 border-b border-dark-border">
      <Link to={`/products/${item.product.id}`} className="w-24 h-24 flex-shrink-0 bg-dark border border-dark-border overflow-hidden">
        <img src={getProductImage(item.product.id)} alt={item.product.name} className="w-full h-full object-cover" />
      </Link>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between">
          <div>
            <Link to={`/products/${item.product.id}`} className="text-white hover:text-gold transition-colors font-medium">
              {item.product.name}
            </Link>
            <p className="text-dark-muted text-sm mt-1">{item.color}</p>
          </div>
          <p className="text-gold font-medium">¥{(item.product.price * item.quantity).toLocaleString()}</p>
        </div>
        <div className="flex items-center justify-between mt-3">
          <QuantitySelector quantity={item.quantity} onChange={q => updateQuantity(item.product.id, q)} />
          <button onClick={() => removeItem(item.product.id)} className="text-dark-muted hover:text-red-400 transition-colors">
            <IoClose size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
