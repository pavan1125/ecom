import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useShop } from '../../context/ShopContext'
import ProductImage from '../../components/ProductImage'

const EMPTY_PRODUCT = {
  name: '',
  description: '',
  price: '',
  category: 'apparel',
  image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
  vendorId: 'vendor-clothing',
  stock: 10,
  customAttributes: [{ Key: '', Value: '' }],
  variants: {
    sizes: [
      { label: 'S', stock: 10 },
      { label: 'M', stock: 10 },
      { label: 'L', stock: 10 },
    ],
    colors: [{ label: 'Default', hex: '#333333' }],
  },
}

export default function Dashboard() {
  const { user, isAdmin, isVendor } = useAuth()
  const {
    products,
    orders,
    settings,
    addProduct,
    updateProduct,
    deleteProduct,
    updateTheme,
    updateStoreName,
    formatPrice,
  } = useShop()

  const [activeTab, setActiveTab] = useState('products')
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_PRODUCT)
  const [themePrimary, setThemePrimary] = useState(settings.theme.primary)
  const [themeSecondary, setThemeSecondary] = useState(settings.theme.secondary)
  const [storeNameInput, setStoreNameInput] = useState(settings.storeName)

  const visibleProducts = isVendor
    ? products.filter((p) => p.vendorId === user.vendorId)
    : products

  const visibleOrders = isAdmin
    ? orders
    : orders.filter((o) =>
        o.items.some((item) => {
          const prod = products.find((p) => p.id === item.productId)
          return prod?.vendorId === user.vendorId
        })
      )

  const resetForm = () => {
    setForm({
      ...EMPTY_PRODUCT,
      vendorId: isVendor ? user.vendorId : 'vendor-clothing',
    })
    setEditingId(null)
  }

  const handleEdit = (product) => {
    setEditingId(product.id)
    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      category: product.category,
      image: product.image,
      vendorId: product.vendorId,
      stock: product.stock ?? 10,
      customAttributes: product.customAttributes || [{ Key: '', Value: '' }],
      variants: product.variants || EMPTY_PRODUCT.variants,
    })
    setActiveTab('products')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      category: form.category,
      image: form.image,
      vendorId: isVendor ? user.vendorId : form.vendorId,
    }

    if (form.category === 'apparel') {
      payload.variants = form.variants
    } else {
      payload.customAttributes = form.customAttributes.filter(
        (a) => a.Key && a.Value
      )
      payload.stock = Number(form.stock)
    }

    if (editingId) {
      updateProduct(editingId, payload)
    } else {
      addProduct(payload)
    }
    resetForm()
  }

  const addAttribute = () => {
    setForm((f) => ({
      ...f,
      customAttributes: [...f.customAttributes, { Key: '', Value: '' }],
    }))
  }

  const updateAttribute = (index, field, value) => {
    setForm((f) => ({
      ...f,
      customAttributes: f.customAttributes.map((a, i) =>
        i === index ? { ...a, [field]: value } : a
      ),
    }))
  }

  const removeAttribute = (index) => {
    setForm((f) => ({
      ...f,
      customAttributes: f.customAttributes.filter((_, i) => i !== index),
    }))
  }

  const tabs = [
    { id: 'products', label: 'Products' },
    { id: 'orders', label: 'Orders' },
    ...(isAdmin ? [{ id: 'settings', label: 'Store Settings' }] : []),
  ]

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">
          {isAdmin ? 'Admin Hub' : 'Vendor Dashboard'}
        </h1>
        <p className="text-slate-500 mt-1">
          {isAdmin
            ? 'Manage all products, view global orders, and configure store theme.'
            : 'Create and edit products for your vendor catalog.'}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-200 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'btn-primary text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'products' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-white border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900 mb-4">
              {editingId ? 'Edit Product' : 'Add New Product'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Product name"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 ring-primary"
              />
              <textarea
                placeholder="Description"
                required
                rows={2}
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 ring-primary"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  placeholder="Price"
                  required
                  min="0"
                  value={form.price}
                  onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 ring-primary"
                />
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 ring-primary"
                >
                  <option value="apparel">Apparel</option>
                  <option value="stone">Stone / Industrial</option>
                </select>
              </div>
              {isAdmin && (
                <input
                  type="text"
                  placeholder="Vendor ID"
                  value={form.vendorId}
                  onChange={(e) => setForm((f) => ({ ...f, vendorId: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 ring-primary"
                />
              )}
              <input
                type="url"
                placeholder="Image URL"
                value={form.image}
                onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 ring-primary"
              />

              {form.category === 'stone' && (
                <>
                  <input
                    type="number"
                    placeholder="Stock quantity"
                    value={form.stock}
                    onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  />
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-slate-700">Custom Attributes</p>
                      <button
                        type="button"
                        onClick={addAttribute}
                        className="text-xs text-primary font-semibold"
                      >
                        + Add Key
                      </button>
                    </div>
                    {form.customAttributes.map((attr, i) => (
                      <div key={i} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          placeholder="Key"
                          value={attr.Key}
                          onChange={(e) => updateAttribute(i, 'Key', e.target.value)}
                          className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Value"
                          value={attr.Value}
                          onChange={(e) => updateAttribute(i, 'Value', e.target.value)}
                          className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => removeAttribute(i)}
                          className="text-red-500 px-2"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl btn-primary py-2.5 text-sm font-semibold"
                >
                  {editingId ? 'Save Changes' : 'Add Product'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 rounded-xl border border-slate-200 text-sm"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900 mb-4">
              Product List ({visibleProducts.length})
            </h2>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {visibleProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-3 rounded-xl bg-white border border-slate-200 p-3"
                >
                  <ProductImage
                    product={product}
                    alt={product.name}
                    containerClassName="w-14 h-14 rounded-lg shrink-0"
                    className="w-full h-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 truncate">{product.name}</p>
                    <p className="text-sm text-primary">{formatPrice(product.price)}</p>
                    <p className="text-xs text-slate-400">{product.vendorId}</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => handleEdit(product)}
                      className="text-xs text-primary font-medium"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProduct(product.id)}
                      className="text-xs text-red-500 font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-4">
          <h2 className="font-semibold text-slate-900">
            {isAdmin ? 'Global Order Pipeline' : 'Orders Containing Your Products'}
          </h2>
          {visibleOrders.length === 0 ? (
            <p className="text-slate-500">No orders found.</p>
          ) : (
            visibleOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl bg-white border border-slate-200 p-5"
              >
                <div className="flex flex-wrap justify-between gap-2 mb-2">
                  <div>
                    <p className="font-semibold">{order.id}</p>
                    <p className="text-sm text-slate-500">{order.customerEmail}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      order.status === 'Paid'
                        ? 'bg-emerald-100 text-emerald-700'
                        : order.status === 'Failed'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                <ul className="text-sm text-slate-600 mb-2">
                  {order.items.map((item, i) => (
                    <li key={i}>
                      {item.name} × {item.quantity} — {formatPrice(item.price * item.quantity)}
                    </li>
                  ))}
                </ul>
                <p className="font-bold">{formatPrice(order.total)}</p>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'settings' && isAdmin && (
        <div className="max-w-lg rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
          <h2 className="font-semibold text-slate-900">Store Configuration</h2>
          <div>
            <label className="text-sm font-medium text-slate-700">Store Name</label>
            <input
              type="text"
              value={storeNameInput}
              onChange={(e) => setStoreNameInput(e.target.value)}
              className="w-full mt-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => updateStoreName(storeNameInput)}
              className="mt-2 text-sm text-primary font-semibold"
            >
              Save Name
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Primary Color</label>
              <input
                type="color"
                value={themePrimary}
                onChange={(e) => setThemePrimary(e.target.value)}
                className="w-full h-10 mt-1 rounded cursor-pointer"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Secondary Color</label>
              <input
                type="color"
                value={themeSecondary}
                onChange={(e) => setThemeSecondary(e.target.value)}
                className="w-full h-10 mt-1 rounded cursor-pointer"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => updateTheme(themePrimary, themeSecondary)}
            className="rounded-xl btn-primary px-6 py-2.5 text-sm font-semibold"
          >
            Apply Theme
          </button>
          <div
            className="rounded-xl p-4 text-white text-sm"
            style={{ backgroundColor: themePrimary }}
          >
            Preview: Primary button style
          </div>
          <div
            className="rounded-xl p-4 text-white text-sm"
            style={{ backgroundColor: themeSecondary }}
          >
            Preview: Secondary header style
          </div>
        </div>
      )}
    </div>
  )
}
