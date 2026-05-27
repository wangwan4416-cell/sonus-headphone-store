import { IoStar, IoCheckmarkCircle } from 'react-icons/io5'
import { getReviewsByProduct } from '../../data/reviews'

interface Props { productId: string }

export default function ReviewList({ productId }: Props) {
  const reviews = getReviewsByProduct(productId)

  if (reviews.length === 0) {
    return <p className="text-dark-muted text-sm py-8">暂无评价</p>
  }

  return (
    <div className="space-y-6">
      {reviews.map(review => (
        <div key={review.id} className="bg-dark-card border border-dark-border p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="flex gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IoStar key={i} size={14} className={i < review.rating ? 'text-gold' : 'text-dark-border'} />
                ))}
              </div>
              <h5 className="text-white font-medium text-sm">{review.title}</h5>
            </div>
            <div className="text-right">
              <p className="text-white text-sm">{review.userName}</p>
              <div className="flex items-center gap-1 justify-end mt-1">
                {review.verified && (
                  <>
                    <IoCheckmarkCircle size={12} className="text-green-500" />
                    <span className="text-dark-muted text-xs">已购买</span>
                  </>
                )}
              </div>
              <p className="text-dark-muted text-xs mt-1">{review.date}</p>
            </div>
          </div>
          <p className="text-dark-muted text-sm leading-relaxed">{review.content}</p>
        </div>
      ))}
    </div>
  )
}
