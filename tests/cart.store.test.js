import { setActivePinia, createPinia } from 'pinia'
import { useCartStore } from '../src/stores/cart'

const a = { id: 1, name: 'A', price: 100 }
const b = { id: 2, name: 'B', price: 250 }

describe('cart store', () => {
  let cart
  beforeEach(() => {
    setActivePinia(createPinia())
    cart = useCartStore()
  })

  it('starts empty', () => {
    expect(cart.isEmpty).toBe(true)
    expect(cart.totalQuantity).toBe(0)
    expect(cart.totalPrice).toBe(0)
  })

  it('adds a new product', () => {
    cart.add(a)
    expect(cart.items).toHaveLength(1)
    expect(cart.totalQuantity).toBe(1)
  })

  it('increments quantity when the same product is added again', () => {
    cart.add(a)
    cart.add(a)
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].quantity).toBe(2)
  })

  it('counts total quantity and total price across products', () => {
    cart.add(a)
    cart.add(a)
    cart.add(b)
    expect(cart.totalQuantity).toBe(3)
    expect(cart.totalPrice).toBe(100 * 2 + 250)
  })

  it('increase and decrease change quantity', () => {
    cart.add(a)
    cart.increase(1)
    expect(cart.items[0].quantity).toBe(2)
    cart.decrease(1)
    expect(cart.items[0].quantity).toBe(1)
  })

  it('decrease never goes below 1', () => {
    cart.add(a)
    cart.decrease(1)
    expect(cart.items[0].quantity).toBe(1)
  })

  it('ignores unknown product ids', () => {
    cart.add(a)
    cart.increase(99)
    cart.decrease(99)
    cart.remove(99)
    expect(cart.totalQuantity).toBe(1)
  })

  it('removes an item and updates totals', () => {
    cart.add(a)
    cart.add(b)
    cart.remove(1)
    expect(cart.items.map((i) => i.product.id)).toEqual([2])
    expect(cart.totalPrice).toBe(250)
  })

  it('clear empties the cart', () => {
    cart.add(a)
    cart.clear()
    expect(cart.isEmpty).toBe(true)
  })
})
