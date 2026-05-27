import { useState } from 'react'
import { useCartStore } from '../../store/cartStore'
import { useUIStore } from '../../store/uiStore'

export default function CouponInput() {
  const [code, setCode] = useState('')
  const { coupon, discount, applyCoupon } = useCartStore()
  const addToast = useUIStore(s => s.addToast)

  const handleApply = () => {
    applyCoupon(code)
    if (code === 'WELCOME10' || code === 'VIP20') {
      addToast(`优惠码已应用: ${discount * 100}% 折扣`, 'success')
    } else {
      addToast('无效的优惠码', 'error')
    }
  }

  return (
    <div>
      {coupon ? (
        <div className="flex items-center justify-between bg-gold/10 border border-gold/30 px-4 py-3">
          <span className="text-gold text-sm">{coupon} — {discount * 100}% 折扣</span>
          <button onClick={() => applyCoupon('')} className="text-dark-muted hover:text-white text-sm">取消</button>
        </div>
      ) : (
        <div className="flex gap-3">
          <input
            type="text"
            value={code}
            onChange={e => setCode(e.target.value)}
            placeholder="优惠码: WELCOME10 / VIP20"
            className="flex-1 bg-dark border border-dark-border px-4 py-2 text-sm text-white placeholder-dark-muted focus:border-gold/50 focus:outline-none"
          />
          <button onClick={handleApply} className="px-4 py-2 border border-gold text-gold text-sm hover:bg-gold/10 transition-colors uppercase tracking-wide">
            使用
          </button>
        </div>
      )}
    </div>
  )
}
