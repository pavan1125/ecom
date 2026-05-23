import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useShop } from '../context/ShopContext'
import { MOCK_PROFILES } from '../data/mockData'

const PROFILE_CARDS = [
  {
    key: 'admin',
    title: 'Admin Master Owner',
    email: MOCK_PROFILES.admin.email,
    description: 'Full access: all products, global orders, theme configuration.',
    icon: '👑',
    accent: 'from-indigo-500 to-purple-600',
    redirect: '/admin',
  },
  {
    key: 'vendor',
    title: 'Clothing Vendor',
    email: MOCK_PROFILES.vendor.email,
    description: 'Manage your catalog. View only items tagged with your vendor ID.',
    icon: '🏪',
    accent: 'from-emerald-500 to-teal-600',
    redirect: '/admin',
  },
  {
    key: 'customer',
    title: 'Standard Customer',
    email: MOCK_PROFILES.customer.email,
    description: 'Browse products, add to cart, and simulate checkout payments.',
    icon: '🛒',
    accent: 'from-orange-400 to-rose-500',
    redirect: '/shop',
  },
]

export default function Login() {
  const { loginAs, isAuthenticated, user } = useAuth()
  const { settings } = useShop()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated || !user) return
    const dest = user.role === 'customer' ? '/shop' : '/admin'
    navigate(dest)
  }, [isAuthenticated, user, navigate])

  const handleSelect = (card) => {
    loginAs(card.key)
    navigate(card.redirect)
  }

  return (
    <div className="min-h-full flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-br from-slate-50 to-indigo-50">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl text-white text-2xl font-bold mb-4 shadow-lg"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            V
          </div>
          <h1 className="text-3xl font-bold text-slate-900">{settings.storeName}</h1>
          <p className="text-slate-500 mt-2">
            Select a pre-filled profile to enter — no password required
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROFILE_CARDS.map((card) => (
            <button
              key={card.key}
              type="button"
              onClick={() => handleSelect(card)}
              className="group text-left rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 focus:outline-none focus:ring-2 ring-primary"
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${card.accent} text-2xl mb-4 shadow-md`}
              >
                {card.icon}
              </div>
              <h2 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                {card.title}
              </h2>
              <p className="text-sm text-primary font-medium mt-1">{card.email}</p>
              <p className="text-sm text-slate-500 mt-3 leading-relaxed">
                {card.description}
              </p>
              <span className="inline-block mt-4 text-sm font-semibold text-primary">
                Log in as {card.title.split(' ').slice(-2).join(' ')} →
              </span>
            </button>
          ))}
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          100% client-side prototype — data persists in localStorage
        </p>
      </div>
    </div>
  )
}
