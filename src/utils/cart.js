// Helper murni untuk item cart: [{ product, quantity }]
export const findItem = (items, productId) => items.find((i) => i.product.id === productId)
export const calcQuantity = (items) => items.reduce((sum, i) => sum + i.quantity, 0)
export const calcTotal = (items) => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
