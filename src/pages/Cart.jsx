import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useShop } from '../context/ShopContext'
import ProductImage from '../components/ProductImage'

export default function Cart() {
  const { user } = useAuth()
  const {
    cart,
    products,
    cartTotal,
    formatPrice,
    removeFromCart,
    updateCartQuantity,
    placeOrder,
  } = useShop()
  const handlePlaceOrder = () => {
    if (!user || cart.length === 0) return
    placeOrder(user)
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-6xl mb-4">🛒</p>
        <h2 className="text-xl font-semibold text-slate-900">Your cart is empty</h2>
        <p className="text-slate-500 mt-2">Add some products to get started.</p>
        <Link
          to="/shop"
          className="inline-block mt-6 rounded-xl btn-primary px-6 py-3 font-semibold"
        >
          Browse Store
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.cartId}
              className="flex gap-4 rounded-2xl bg-white border border-slate-200 p-4"
            >
              <ProductImage
                product={
                  products.find((p) => p.id === item.productId) || {
                    id: item.productId,
                    category: item.category || 'apparel',
                    name: item.name,
                  }
                }
                alt={item.name}
                containerClassName="w-20 h-20 rounded-xl shrink-0"
                className="w-full h-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-slate-900 truncate">{item.name}</h3>
                {(item.size || item.color) && (
                  <p className="text-sm text-slate-500">
                    {[item.size, item.color].filter(Boolean).join(' · ')}
                  </p>
                )}
                <p className="text-primary font-bold mt-1">
                  {formatPrice(item.price)}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center rounded-lg border border-slate-200">
                  <button
                    type="button"
                    onClick={() => updateCartQuantity(item.cartId, item.quantity - 1)}
                    className="px-2 py-1 hover:bg-slate-50"
                  >
                    −
                  </button>
                  <span className="px-3 text-sm font-medium">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateCartQuantity(item.cartId, item.quantity + 1)}
                    className="px-2 py-1 hover:bg-slate-50"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.cartId)}
                  className="text-xs text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-6 h-fit sticky top-24">
          <h2 className="font-semibold text-slate-900 mb-4">Order Summary</h2>
          <div className="flex justify-between text-slate-600 mb-2">
            <span>Subtotal</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <div className="flex justify-between text-slate-600 mb-4">
            <span>Delivery</span>
            <span className="text-emerald-600 font-medium">Free</span>
          </div>
          <div className="border-t border-slate-200 pt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-primary">{formatPrice(cartTotal)}</span>
          </div>
          <button
            type="button"
            onClick={handlePlaceOrder}
            className="w-full mt-6 rounded-xl btn-primary py-3 font-semibold"
          >
            Place Order & Pay
          </button>
        </div>
      </div>
    </div>
  )
}
