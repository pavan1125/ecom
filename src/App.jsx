import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ShopProvider } from './context/ShopContext'
import ShopLayout from './layouts/ShopLayout'
import Login from './pages/Login'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import Dashboard from './pages/admin/Dashboard'

function RequireAuth() {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <Outlet />
}

function RequireRole({ children, roles }) {
  const { user } = useAuth()
  if (!user || !roles.includes(user.role)) {
    if (user?.role === 'admin' || user?.role === 'vendor') {
      return <Navigate to="/admin" replace />
    }
    return <Navigate to="/shop" replace />
  }
  return children
}

function LoginRedirect() {
  const { isAuthenticated, user } = useAuth()
  if (!isAuthenticated) return <Login />
  if (user?.role === 'admin' || user?.role === 'vendor') {
    return <Navigate to="/admin" replace />
  }
  return <Navigate to="/shop" replace />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginRedirect />} />
      <Route element={<RequireAuth />}>
        <Route element={<ShopLayout />}>
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<ProductDetail />} />
          <Route
            path="/cart"
            element={
              <RequireRole roles={['customer', 'admin']}>
                <Cart />
              </RequireRole>
            }
          />
          <Route
            path="/orders"
            element={
              <RequireRole roles={['customer', 'admin']}>
                <Orders />
              </RequireRole>
            }
          />
          <Route
            path="/admin"
            element={
              <RequireRole roles={['admin', 'vendor']}>
                <Dashboard />
              </RequireRole>
            }
          />
        </Route>
      </Route>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ShopProvider>
          <AppRoutes />
        </ShopProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
