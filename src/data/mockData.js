export const MOCK_PROFILES = {
  admin: {
    id: 'user-admin',
    email: 'admin@store.com',
    name: 'Admin Master Owner',
    role: 'admin',
    vendorId: null,
  },
  vendor: {
    id: 'user-vendor-clothing',
    email: 'clothing_seller@store.com',
    name: 'Clothing Vendor',
    role: 'vendor',
    vendorId: 'vendor-clothing',
  },
  customer: {
    id: 'user-customer',
    email: 'buyer@customer.com',
    name: 'Standard Customer',
    role: 'customer',
    vendorId: null,
  },
}

export const DEFAULT_SETTINGS = {
  storeName: 'Vanguard Marketplace',
  currency: '₹',
  theme: {
    primary: '#4F46E5',
    secondary: '#0F172A',
  },
}

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Classic Cotton Oxford Shirt',
    description: 'Breathable cotton shirt with a tailored fit. Perfect for office and casual wear.',
    price: 1299,
    category: 'apparel',
    vendorId: 'vendor-clothing',
    image: 'https://picsum.photos/seed/vanguard-prod-1/400/400',
    variants: {
      sizes: [
        { label: 'S', stock: 12 },
        { label: 'M', stock: 28 },
        { label: 'L', stock: 15 },
      ],
      colors: [
        { label: 'White', hex: '#FFFFFF' },
        { label: 'Sky Blue', hex: '#87CEEB' },
        { label: 'Navy', hex: '#1e3a5f' },
      ],
    },
  },
  {
    id: 'prod-2',
    name: 'Slim Fit Denim Jacket',
    description: 'Premium stretch denim jacket with modern slim silhouette.',
    price: 2499,
    category: 'apparel',
    vendorId: 'vendor-clothing',
    image: 'https://images.unsplash.com/photo-1551028714-22cb870c6d7f?w=400&h=400&fit=crop',
    variants: {
      sizes: [
        { label: 'S', stock: 8 },
        { label: 'M', stock: 20 },
        { label: 'L', stock: 10 },
      ],
      colors: [
        { label: 'Indigo', hex: '#3f51b5' },
        { label: 'Black', hex: '#111111' },
      ],
    },
  },
  {
    id: 'prod-3',
    name: 'Linen Summer Dress',
    description: 'Lightweight linen dress for warm weather occasions.',
    price: 1899,
    category: 'apparel',
    vendorId: 'vendor-clothing',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059ee581e?w=400&h=400&fit=crop',
    variants: {
      sizes: [
        { label: 'S', stock: 6 },
        { label: 'M', stock: 14 },
        { label: 'L', stock: 9 },
      ],
      colors: [
        { label: 'Beige', hex: '#d4c4a8' },
        { label: 'Sage Green', hex: '#9caf88' },
      ],
    },
  },
  {
    id: 'prod-4',
    name: 'Polished Granite Slab',
    description: 'Premium polished granite slab for countertops and flooring.',
    price: 8500,
    category: 'stone',
    vendorId: 'vendor-stone',
    image: 'https://images.unsplash.com/photo-1615873968403-89e068614b7b?w=400&h=400&fit=crop',
    customAttributes: [
      { Key: 'Material', Value: 'Polished Granite' },
      { Key: 'Thickness', Value: '20mm' },
      { Key: 'Finish', Value: 'High Gloss' },
      { Key: 'Dimensions', Value: '120cm x 60cm' },
    ],
    stock: 25,
  },
  {
    id: 'prod-5',
    name: 'Marble Vanity Top',
    description: 'Elegant Carrara-style marble vanity top with pre-cut sink opening.',
    price: 12500,
    category: 'stone',
    vendorId: 'vendor-stone',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=400&fit=crop',
    customAttributes: [
      { Key: 'Material', Value: 'Engineered Marble' },
      { Key: 'Thickness', Value: '30mm' },
      { Key: 'Edge Profile', Value: 'Bullnose' },
      { Key: 'Dimensions', Value: '90cm x 50cm' },
    ],
    stock: 12,
  },
  {
    id: 'prod-6',
    name: 'Quartz Kitchen Counter',
    description: 'Durable engineered quartz surface resistant to stains and scratches.',
    price: 15200,
    category: 'stone',
    vendorId: 'vendor-stone',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=400&fit=crop',
    customAttributes: [
      { Key: 'Material', Value: 'Engineered Quartz' },
      { Key: 'Thickness', Value: '25mm' },
      { Key: 'Pattern', Value: 'Calacatta Vein' },
      { Key: 'Dimensions', Value: '300cm x 65cm' },
    ],
    stock: 8,
  },
]

export const INITIAL_ORDERS = [
  {
    id: 'ord-1001',
    customerId: 'user-customer',
    customerEmail: 'buyer@customer.com',
    items: [
      { productId: 'prod-1', name: 'Classic Cotton Oxford Shirt', quantity: 1, price: 1299, size: 'M', color: 'White' },
    ],
    total: 1299,
    status: 'Paid',
    createdAt: '2026-05-20T10:30:00Z',
  },
  {
    id: 'ord-1002',
    customerId: 'user-customer',
    customerEmail: 'buyer@customer.com',
    items: [
      { productId: 'prod-4', name: 'Polished Granite Slab', quantity: 2, price: 8500 },
    ],
    total: 17000,
    status: 'Paid',
    createdAt: '2026-05-18T14:15:00Z',
  },
]
