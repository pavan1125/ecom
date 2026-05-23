import { useAuth } from '../context/AuthContext'
import { useShop } from '../context/ShopContext'

export default function Orders() {
  const { user } = useAuth()
  const { orders, formatPrice } = useShop()

  const myOrders = orders.filter(
    (o) => o.customerId === user?.id || o.customerEmail === user?.email
  )

  const statusColor = {
    Paid: 'bg-emerald-100 text-emerald-700',
    Pending: 'bg-amber-100 text-amber-700',
    Failed: 'bg-red-100 text-red-700',
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">My Orders</h1>

      {myOrders.length === 0 ? (
        <p className="text-slate-500 text-center py-12">No orders yet.</p>
      ) : (
        <div className="space-y-4">
          {myOrders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl bg-white border border-slate-200 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                <div>
                  <p className="font-semibold text-slate-900">{order.id}</p>
                  <p className="text-sm text-slate-500">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    statusColor[order.status] || 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {order.status}
                </span>
              </div>
              <ul className="text-sm text-slate-600 space-y-1 mb-3">
                {order.items.map((item, i) => (
                  <li key={i}>
                    {item.name} × {item.quantity}
                    {item.size && ` (${item.size}${item.color ? `, ${item.color}` : ''})`}
                  </li>
                ))}
              </ul>
              {order.paymentMethod && (
                <p className="text-xs text-slate-400">
                  Paid via {order.paymentMethod}
                  {order.transactionId && ` · ${order.transactionId}`}
                </p>
              )}
              <p className="font-bold text-primary">{formatPrice(order.total)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
