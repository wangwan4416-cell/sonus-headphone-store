import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import CartItem from '../components/cart/CartItem'
import CartSummary from '../components/cart/CartSummary'
import { Button } from '../components/ui'

export default function CartPage() {
  const { items, getCount } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-20 text-center">
        <p className="text-dark-muted text-lg mb-2">购物车是空的</p>
        <p className="text-dark-muted text-sm mb-8">去挑选一副心仪的耳机吧</p>
        <Link to="/products"><Button variant="outline">浏览产品</Button></Link>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-light mb-2">购物车</h1>
        <p className="text-dark-muted text-sm mb-10">{getCount()} 件商品</p>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            {items.map(item => (
              <CartItem key={`${item.product.id}-${item.color}`} item={item} />
            ))}
          </div>
          <div>
            <CartSummary />
            <Link to="/checkout" className="block mt-4">
              <Button variant="primary" size="lg" className="w-full">去结算</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
