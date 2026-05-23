import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useShop } from '../context/ShopContext'
import ProductImage from '../components/ProductImage'

export default function ProductDetail() {
  const { id } = useParams()
  const { isCustomer, isAdmin } = useAuth()
  const { products, addToCart, formatPrice } = useShop()
  const product = products.find((p) => p.id === id)

  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500">Product not found.</p>
        <Link to="/shop" className="text-primary font-medium mt-2 inline-block">
          ← Back to store
        </Link>
      </div>
    )
  }

  const canPurchase = isCustomer || isAdmin
  const isApparel = product.category === 'apparel'

  const handleAddToCart = () => {
    if (isApparel && (!selectedSize || !selectedColor)) return
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      category: product.category,
      ...(isApparel && { size: selectedSize, color: selectedColor }),
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div>
      <Link to="/shop" className="text-sm text-primary font-medium mb-4 inline-block">
        ← Back to store
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ProductImage
          product={product}
          alt={product.name}
          containerClassName="rounded-2xl aspect-square w-full"
          className="w-full h-full object-cover"
        />

        <div>
          <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
            {product.category}
          </span>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">{product.name}</h1>
          <p className="text-3xl font-bold text-primary mt-3">
            {formatPrice(product.price)}
          </p>
          <p className="text-slate-600 mt-4 leading-relaxed">{product.description}</p>

          {isApparel && product.variants && (
            <div className="mt-6 space-y-4">
              <div>
                <p className="text-sm font-medium text-slate-700 mb-2">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.sizes.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      disabled={s.stock === 0}
                      onClick={() => setSelectedSize(s.label)}
                      className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                        selectedSize === s.label
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-slate-200 hover:border-slate-300'
                      } ${s.stock === 0 ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                      {s.label}
                      <span className="text-xs text-slate-400 ml-1">({s.stock})</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700 mb-2">Color</p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.colors.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      onClick={() => setSelectedColor(c.label)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors ${
                        selectedColor === c.label
                          ? 'border-primary bg-primary/10'
                          : 'border-slate-200'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-slate-300"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {product.customAttributes && (
            <div className="mt-6">
              <p className="text-sm font-medium text-slate-700 mb-2">Specifications</p>
              <dl className="rounded-xl border border-slate-200 divide-y divide-slate-100">
                {product.customAttributes.map((attr) => (
                  <div key={attr.Key} className="flex justify-between px-4 py-2.5 text-sm">
                    <dt className="text-slate-500">{attr.Key}</dt>
                    <dd className="font-medium text-slate-800">{attr.Value}</dd>
                  </div>
                ))}
              </dl>
              {product.stock != null && (
                <p className="text-sm text-slate-500 mt-2">In stock: {product.stock} units</p>
              )}
            </div>
          )}

          {canPurchase && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-lg hover:bg-slate-50"
                >
                  −
                </button>
                <span className="px-4 py-2 font-medium min-w-[2rem] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-2 text-lg hover:bg-slate-50"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isApparel && (!selectedSize || !selectedColor)}
                className="flex-1 min-w-[200px] rounded-xl btn-primary px-6 py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {added ? 'Added to Cart ✓' : 'Add to Cart'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
