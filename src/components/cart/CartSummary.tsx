import { useCartStore } from '../../store/cartStore'
import CouponInput from './CouponInput'

export default function CartSummary() {
  const { items, getTotal } = useCartStore()
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const total = getTotal()
  const savings = subtotal - total

  return (
    <div className="bg-dark-card border border-dark-border p-6 space-y-4">
      <h3 className="text-lg font-medium text-white">订单摘要</h3>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-dark-muted">商品小计</span>
          <span className="text-white">¥{subtotal.toLocaleString()}</span>
        </div>
        {savings > 0 && (
          <div className="flex justify-between">
            <span className="text-dark-muted">优惠折扣</span>
            <span className="text-green-400">-¥{savings.toLocaleString()}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-dark-muted">运费</span>
          <span className="text-white">免运费</span>
        </div>
        <div className="border-t border-dark-border pt-3 flex justify-between">
          <span className="text-white font-medium">合计</span>
          <span className="text-gold text-lg font-semibold">¥{total.toLocaleString()}</span>
        </div>
      </div>
      <CouponInput />
    </div>
  )
}
