import { useState } from 'react'
import { getProductImage } from '../../data/images'

interface Props {
  productId: string
  productName: string
}

export default function ImageGallery({ productId, productName }: Props) {
  const [activeIndex, setActiveIndex] = useState(0)
  const images = [0, 1].map(i => getProductImage(productId, i))

  return (
    <div>
      <div className="bg-dark-card border border-dark-border mb-4 overflow-hidden">
        <img src={images[activeIndex]} alt={`${productName} - ${activeIndex + 1}`} className="w-full aspect-square object-cover" />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-20 h-20 border overflow-hidden flex-shrink-0 transition-colors ${
                i === activeIndex ? 'border-gold' : 'border-dark-border hover:border-dark-muted'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
