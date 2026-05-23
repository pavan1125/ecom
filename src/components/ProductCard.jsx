import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext'
import ProductImage from './ProductImage'

export default function ProductCard({ product }) {
  const { formatPrice } = useShop()

  return (
    <Link
      to={`/shop/${product.id}`}
      className="group flex flex-col rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      <ProductImage
        product={product}
        alt={product.name}
        containerClassName="aspect-square w-full"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-400 mb-1">
          {product.category}
        </span>
        <h3 className="font-semibold text-slate-900 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-slate-500 mt-1 line-clamp-2 flex-1">
          {product.description}
        </p>
        <p className="text-lg font-bold text-primary mt-3">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  )
}
