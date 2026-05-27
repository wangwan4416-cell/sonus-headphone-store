import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { useUIStore } from '../store/uiStore'
import { Button } from '../components/ui'

export default function CheckoutPage() {
  const { items, coupon, discount, getTotal, clearCart } = useCartStore()
  const addToast = useUIStore(s => s.addToast)
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', zip: '', note: '' })
  const [payment, setPayment] = useState('wechat')
  const [submitted, setSubmitted] = useState(false)

  if (items.length === 0 && !submitted) {
    return (
      <div className="pt-32 pb-20 text-center">
        <p className="text-dark-muted text-lg">购物车是空的</p>
        <Link to="/products" className="text-gold hover:text-gold-light text-sm mt-4 inline-block">浏览产品</Link>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="pt-32 pb-20 text-center">
        <div className="max-w-md mx-auto">
          <p className="text-gold text-5xl mb-6">&#10003;</p>
          <h1 className="text-2xl font-light mb-4">订单已提交</h1>
          <p className="text-dark-muted mb-8">感谢您的购买！我们会尽快处理您的订单。</p>
          <Link to="/"><Button variant="outline">返回首页</Button></Link>
        </div>
      </div>
    )
  }

  const total = getTotal()
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    addToast('订单提交成功！感谢您的购买', 'success')
    clearCart()
  }

  const update = (field: string, value: string) => setForm(f => ({ ...f, [field]: value }))

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-light mb-10">结账</h1>
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="text-lg font-medium mb-6">收货信息</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-dark-muted uppercase tracking-wide mb-2">姓名 *</label>
                  <input required value={form.name} onChange={e => update('name', e.target.value)} className="w-full bg-dark border border-dark-border px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-dark-muted uppercase tracking-wide mb-2">电话 *</label>
                  <input required value={form.phone} onChange={e => update('phone', e.target.value)} className="w-full bg-dark border border-dark-border px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-dark-muted uppercase tracking-wide mb-2">地址 *</label>
                  <input required value={form.address} onChange={e => update('address', e.target.value)} className="w-full bg-dark border border-dark-border px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-dark-muted uppercase tracking-wide mb-2">城市 *</label>
                  <input required value={form.city} onChange={e => update('city', e.target.value)} className="w-full bg-dark border border-dark-border px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-dark-muted uppercase tracking-wide mb-2">邮编</label>
                  <input value={form.zip} onChange={e => update('zip', e.target.value)} className="w-full bg-dark border border-dark-border px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-dark-muted uppercase tracking-wide mb-2">备注</label>
                  <textarea value={form.note} onChange={e => update('note', e.target.value)} rows={2} className="w-full bg-dark border border-dark-border px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none resize-none" />
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-medium mb-6">支付方式</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'wechat', label: '微信支付' },
                  { id: 'alipay', label: '支付宝' },
                  { id: 'card', label: '银行卡' },
                  { id: 'paypal', label: 'PayPal' },
                ].map(p => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPayment(p.id)}
                    className={`p-4 border text-sm transition-colors ${payment === p.id ? 'border-gold text-gold bg-gold/5' : 'border-dark-border text-dark-muted hover:text-white'}`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </section>
          </div>

          <div>
            <div className="bg-dark-card border border-dark-border p-6 sticky top-24">
              <h3 className="text-lg font-medium mb-4">订单详情</h3>
              <div className="space-y-3 mb-4">
                {items.map(item => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-dark-muted">{item.product.name} x{item.quantity}</span>
                    <span className="text-white">¥{(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-dark-border pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-dark-muted">小计</span>
                  <span className="text-white">¥{items.reduce((s, i) => s + i.product.price * i.quantity, 0).toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-dark-muted">优惠 ({coupon})</span>
                    <span className="text-green-400">-{discount * 100}%</span>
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
              <Button type="submit" variant="primary" size="lg" className="w-full mt-6">确认下单</Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
