import { useState, useEffect } from 'react'
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useShop } from '../context/ShopContext'
import PaymentModal from '../components/PaymentModal'

function isNavActive(pathname, linkTo) {
  if (linkTo === '/shop') {
    return pathname === '/shop' || pathname.startsWith('/shop/')
  }
  return pathname === linkTo
}

export default function ShopLayout() {
  const { user, logout, isAdmin, isVendor, isCustomer } = useAuth()
  const { settings, cartCount, showPaymentModal } = useShop()
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const root = document.getElementById('root')
    const lockScroll = drawerOpen || showPaymentModal
    if (lockScroll) {
      root?.style.setProperty('overflow', 'hidden')
      document.body.style.overflow = 'hidden'
    } else {
      root?.style.removeProperty('overflow')
      document.body.style.overflow = ''
    }
    return () => {
      root?.style.removeProperty('overflow')
      document.body.style.overflow = ''
    }
  }, [drawerOpen, showPaymentModal])
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
    setDrawerOpen(false)
  }

  const navLinks = [
    { to: '/shop', label: 'Store', roles: ['admin', 'vendor', 'customer'] },
    ...(isAdmin
      ? [
          { to: '/cart', label: 'Cart', roles: ['admin'] },
          { to: '/orders', label: 'My Orders', roles: ['admin'] },
        ]
      : []),
    ...(isCustomer
      ? [
          { to: '/cart', label: 'Cart', roles: ['customer'] },
          { to: '/orders', label: 'My Orders', roles: ['customer'] },
        ]
      : []),
    ...(isAdmin
      ? [{ to: '/admin', label: 'Admin Hub', roles: ['admin'] }]
      : []),
    ...(isVendor
      ? [{ to: '/admin', label: 'Vendor Dashboard', roles: ['vendor'] }]
      : []),
  ].filter((link) => !user || link.roles.includes(user.role))

  const renderNavLink = (link, mobile = false) => {
    const active = isNavActive(location.pathname, link.to)

    let className =
      'flex items-center gap-2 rounded-lg text-sm font-medium transition-colors '

    if (mobile) {
      className += active
        ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 px-4 py-3'
        : 'text-slate-700 hover:bg-slate-100 px-4 py-3'
    } else {
      className += active
        ? 'bg-white/20 text-white px-3 py-2'
        : 'text-white/80 hover:text-white hover:bg-white/10 px-3 py-2'
    }

    return (
      <Link
        key={link.to}
        to={link.to}
        onClick={() => mobile && setDrawerOpen(false)}
        className={className}
      >
        <span>{link.label}</span>
        {link.to === '/cart' && cartCount > 0 && (
          <span
            className={`inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 text-xs rounded-full font-bold ${
              mobile
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-indigo-700'
            }`}
          >
            {cartCount}
          </span>
        )}
      </Link>
    )
  }

  return (
    <div className="min-h-full flex flex-col">
      <header className="sticky top-0 z-40 bg-secondary text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                className="md:hidden shrink-0 p-2 rounded-lg hover:bg-white/10"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <Link to="/shop" className="font-bold text-lg tracking-tight truncate">
                {settings.storeName}
              </Link>
            </div>

            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => renderNavLink(link, false))}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              {user && (
                <div className="hidden sm:block text-right">
                  <p className="text-xs text-white/60">{user.role}</p>
                  <p className="text-sm font-medium truncate max-w-[140px]">{user.name}</p>
                </div>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="text-sm px-3 py-1.5 rounded-lg border border-white/30 hover:bg-white/10 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setDrawerOpen(false)}
            aria-hidden
          />
          <aside className="absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-white shadow-xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-slate-200">
              <span className="font-bold text-slate-900 truncate pr-2">{settings.storeName}</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="shrink-0 p-2 rounded-lg hover:bg-slate-100 text-slate-600"
                aria-label="Close menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col gap-1 p-3 flex-1 overflow-y-auto">
              {navLinks.map((link) => renderNavLink(link, true))}
            </nav>
            {user && (
              <div className="p-4 border-t border-slate-200 text-sm text-slate-500">
                Signed in as <strong className="text-slate-800 block truncate">{user.email}</strong>
              </div>
            )}
          </aside>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-slate-200 py-4 text-center text-sm text-slate-500">
        {settings.storeName} — Prototype Demo (Local State Only)
      </footer>

      <PaymentModal />
    </div>
  )
}
