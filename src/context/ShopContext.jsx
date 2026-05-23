import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { DEFAULT_SETTINGS, INITIAL_PRODUCTS, INITIAL_ORDERS } from '../data/mockData'
import { normalizeProductImages, getProductImageUrl } from '../utils/productImages'

const ShopContext = createContext(null)

const PRODUCTS_KEY = 'vanguard_products'
const ORDERS_KEY = 'vanguard_orders'
const SETTINGS_KEY = 'vanguard_settings'
const CART_KEY = 'vanguard_cart'

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return JSON.parse(raw)
  } catch {
    /* ignore */
  }
  return fallback
}

function loadSettings() {
  const data = loadJson(SETTINGS_KEY, DEFAULT_SETTINGS)
  return {
    ...DEFAULT_SETTINGS,
    ...data,
    theme: { ...DEFAULT_SETTINGS.theme, ...(data?.theme || {}) },
  }
}

function loadProducts() {
  const data = loadJson(PRODUCTS_KEY, INITIAL_PRODUCTS)
  if (!Array.isArray(data)) return normalizeProductImages(INITIAL_PRODUCTS)
  return normalizeProductImages(data)
}

function loadOrders() {
  const data = loadJson(ORDERS_KEY, INITIAL_ORDERS)
  return Array.isArray(data) ? data : INITIAL_ORDERS
}

function loadCart() {
  const data = loadJson(CART_KEY, [])
  return Array.isArray(data) ? data : []
}

function applyThemeToDocument(theme) {
  document.documentElement.style.setProperty('--color-primary', theme.primary)
  document.documentElement.style.setProperty('--color-secondary', theme.secondary)
}

export function ShopProvider({ children }) {
  const [settings, setSettings] = useState(loadSettings)
  const [products, setProducts] = useState(loadProducts)
  const [orders, setOrders] = useState(loadOrders)
  const [cart, setCart] = useState(loadCart)
  const [pendingOrder, setPendingOrder] = useState(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)

  useEffect(() => {
    applyThemeToDocument(settings.theme)
  }, [settings.theme])

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  }, [settings])

  useEffect(() => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
  }, [products])

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const updateTheme = useCallback((primary, secondary) => {
    setSettings((prev) => ({
      ...prev,
      theme: { primary, secondary },
    }))
  }, [])

  const updateStoreName = useCallback((storeName) => {
    setSettings((prev) => ({ ...prev, storeName }))
  }, [])

  const addProduct = useCallback((product) => {
    const id = `prod-${Date.now()}`
    const entry = { ...product, id, image: getProductImageUrl({ ...product, id }) }
    setProducts((prev) => [...prev, entry])
  }, [])

  const updateProduct = useCallback((id, updates) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    )
  }, [])

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const key = `${item.productId}-${item.size || ''}-${item.color || ''}`
      const existing = prev.find(
        (c) =>
          `${c.productId}-${c.size || ''}-${c.color || ''}` === key
      )
      if (existing) {
        return prev.map((c) =>
          `${c.productId}-${c.size || ''}-${c.color || ''}` === key
            ? { ...c, quantity: c.quantity + item.quantity }
            : c
        )
      }
      return [...prev, { ...item, cartId: `cart-${Date.now()}` }]
    })
  }, [])

  const removeFromCart = useCallback((cartId) => {
    setCart((prev) => prev.filter((c) => c.cartId !== cartId))
  }, [])

  const updateCartQuantity = useCallback((cartId, quantity) => {
    if (quantity < 1) {
      setCart((prev) => prev.filter((c) => c.cartId !== cartId))
      return
    }
    setCart((prev) =>
      prev.map((c) => (c.cartId === cartId ? { ...c, quantity } : c))
    )
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const placeOrder = useCallback((customer) => {
    if (cart.length === 0) return null
    const order = {
      id: `ord-${Date.now()}`,
      customerId: customer.id,
      customerEmail: customer.email,
      items: cart.map(({ productId, name, quantity, price, size, color }) => ({
        productId,
        name,
        quantity,
        price,
        ...(size && { size }),
        ...(color && { color }),
      })),
      total: cartTotal,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    }
    setPendingOrder(order)
    setShowPaymentModal(true)
    return order
  }, [cart, cartTotal])

  const finalizePayment = useCallback((success, paymentMeta = {}) => {
    if (!pendingOrder) return null
    if (success) {
      const paidOrder = {
        ...pendingOrder,
        status: 'Paid',
        paidAt: new Date().toISOString(),
        ...paymentMeta,
      }
      setOrders((prev) => [paidOrder, ...prev])
      clearCart()
      setPendingOrder(null)
      return paidOrder
    }
    const failedOrder = { ...pendingOrder, status: 'Failed' }
    setOrders((prev) => [failedOrder, ...prev])
    setPendingOrder(null)
    return null
  }, [pendingOrder, clearCart])

  const closePaymentModal = useCallback(() => {
    setPendingOrder(null)
    setShowPaymentModal(false)
  }, [])

  const formatPrice = useCallback(
    (amount) => `${settings.currency}${amount.toLocaleString('en-IN')}`,
    [settings.currency]
  )

  return (
    <ShopContext.Provider
      value={{
        settings,
        products,
        orders,
        cart,
        cartTotal,
        cartCount,
        pendingOrder,
        showPaymentModal,
        updateTheme,
        updateStoreName,
        addProduct,
        updateProduct,
        deleteProduct,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        placeOrder,
        finalizePayment,
        closePaymentModal,
        formatPrice,
      }}
    >
      {children}
    </ShopContext.Provider>
  )
}

export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used within ShopProvider')
  return ctx
}
