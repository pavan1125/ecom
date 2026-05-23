import { useAuth } from '../context/AuthContext'
import { useShop } from '../context/ShopContext'
import ProductCard from '../components/ProductCard'

export default function Shop() {
  const { user, isVendor } = useAuth()
  const { products } = useShop()

  const visibleProducts = isVendor
    ? products.filter((p) => p.vendorId === user.vendorId)
    : products

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          {isVendor ? 'Your Product Catalog' : 'Browse Products'}
        </h1>
        <p className="text-slate-500 mt-1">
          {visibleProducts.length} items available
          {isVendor && ' (filtered to your vendor ID)'}
        </p>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          No products to display.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
