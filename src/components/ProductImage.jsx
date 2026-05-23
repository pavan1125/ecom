import { useState } from 'react'
import { getProductImageUrl, getCategoryStyle } from '../utils/productImages'

export default function ProductImage({
  product,
  alt,
  className = '',
  containerClassName = '',
}) {
  const [failed, setFailed] = useState(false)
  const category = product?.category || 'apparel'
  const style = getCategoryStyle(category)
  const label = alt || product?.name || 'Product'

  if (failed || !product) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br ${style.gradient} ${containerClassName}`}
        role="img"
        aria-label={label}
      >
        <span className="text-4xl opacity-90">{style.emoji}</span>
      </div>
    )
  }

  return (
    <div className={`overflow-hidden bg-slate-100 ${containerClassName}`}>
      <img
        src={getProductImageUrl(product)}
        alt={label}
        className={className}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  )
}
