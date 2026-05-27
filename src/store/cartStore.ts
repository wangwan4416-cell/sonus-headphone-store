import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '../data/products'

export interface CartItem {
  product: Product
  quantity: number
  color: string
}

interface CartState {
  items: CartItem[]
  coupon: string | null
  discount: number
  addItem: (product: Product, color: string) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  applyCoupon: (code: string) => void
  clearCart: () => void
  getTotal: () => number
  getCount: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      discount: 0,

      addItem: (product, color) => {
        const items = get().items
        const existing = items.find(i => i.product.id === product.id && i.color === color)
        if (existing) {
          set({
            items: items.map(i =>
              i.product.id === product.id && i.color === color
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          })
        } else {
          set({ items: [...items, { product, quantity: 1, color }] })
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter(i => i.product.id !== productId) })
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        set({
          items: get().items.map(i =>
            i.product.id === productId ? { ...i, quantity } : i
          ),
        })
      },

      applyCoupon: (code) => {
        if (code === 'WELCOME10') set({ coupon: code, discount: 0.1 })
        else if (code === 'VIP20') set({ coupon: code, discount: 0.2 })
        else set({ coupon: null, discount: 0 })
      },

      clearCart: () => set({ items: [], coupon: null, discount: 0 }),

      getTotal: () => {
        const { items, discount } = get()
        const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
        return subtotal * (1 - discount)
      },

      getCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'headphone-cart' }
  )
)
