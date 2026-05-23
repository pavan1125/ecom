const CATEGORY_STYLES = {
  apparel: { gradient: 'from-indigo-400 to-purple-500', emoji: '👕' },
  stone: { gradient: 'from-stone-500 to-slate-700', emoji: '🪨' },
}

export function getProductImageUrl(product) {
  if (!product) return ''
  const id = typeof product === 'string' ? product : product.id || 'default'
  const category = typeof product === 'string' ? 'apparel' : product.category || 'apparel'
  return `https://picsum.photos/seed/vanguard-${id}/${category === 'stone' ? 500 : 400}/${category === 'stone' ? 400 : 400}`
}

export function getCategoryStyle(category) {
  return CATEGORY_STYLES[category] || CATEGORY_STYLES.apparel
}

export function normalizeProductImages(products) {
  if (!Array.isArray(products)) return []
  return products.map((p) => ({
    ...p,
    image: getProductImageUrl(p),
  }))
}
