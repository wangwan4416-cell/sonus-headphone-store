import { IoAdd, IoRemove } from 'react-icons/io5'

interface Props {
  quantity: number
  onChange: (qty: number) => void
  min?: number
  max?: number
}

export default function QuantitySelector({ quantity, onChange, min = 1, max = 99 }: Props) {
  return (
    <div className="flex items-center border border-dark-border">
      <button
        onClick={() => onChange(quantity - 1)}
        disabled={quantity <= min}
        className="p-2 text-dark-muted hover:text-white disabled:opacity-30 transition-colors"
      >
        <IoRemove size={16} />
      </button>
      <span className="w-10 text-center text-sm font-medium select-none">{quantity}</span>
      <button
        onClick={() => onChange(quantity + 1)}
        disabled={quantity >= max}
        className="p-2 text-dark-muted hover:text-white disabled:opacity-30 transition-colors"
      >
        <IoAdd size={16} />
      </button>
    </div>
  )
}
