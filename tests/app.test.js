import { mount, flushPromises } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import App from '../src/App.vue'
import { useCartStore } from '../src/stores/cart'
import { useProductStore } from '../src/stores/products'

async function mountApp() {
  vi.useFakeTimers()
  const pinia = createPinia()
  setActivePinia(pinia)
  const wrapper = mount(App, { global: { plugins: [pinia] }, attachTo: document.body })
  await vi.advanceTimersByTimeAsync(1500) // selesai loading produk
  return wrapper
}

const dialog = () => document.querySelector('[role="dialog"]')
const badge = (w) => w.get('[data-test="cart-button"] [data-test="badge"]').text()
const addProduct = (w, i) => w.findAll('button').filter((b) => b.text() === '加入購物車')[i].trigger('click')

describe('shop page', () => {
  let w
  beforeEach(async () => { w = await mountApp() })
  afterEach(() => { w.unmount(); vi.useRealTimers() })

  it('renders all products after loading', () => {
    expect(w.find('[data-test="loading"]').exists()).toBe(false)
    expect(w.findAll('h3')).toHaveLength(8)
  })

  it('header cart badge starts at 0 and sums quantity', async () => {
    expect(badge(w)).toBe('0')
    await addProduct(w, 0)
    await addProduct(w, 0)
    await addProduct(w, 1)
    expect(badge(w)).toBe('3')
  })

  it('search filters products and shows empty state', async () => {
    await w.get('input[type="search"]').setValue('鍵盤')
    expect(w.findAll('h3').map((h) => h.text())).toEqual(['機械鍵盤'])
    await w.get('input[type="search"]').setValue('zzz')
    expect(w.find('[data-test="no-result"]').exists()).toBe(true)
  })

  it('cart drawer lists items with correct total', async () => {
    await addProduct(w, 0) // 2999
    await addProduct(w, 3) // 899
    await addProduct(w, 3)
    expect(w.get('[data-test="total"]').text()).toBe('NT$ 4,797')
    expect(w.findAll('[data-test="quantity"]').map((q) => q.text())).toEqual(['1', '2'])
  })

  it('quantity buttons update quantity, total and badge', async () => {
    await addProduct(w, 6) // 599
    await w.get('[data-test="increase"]').trigger('click')
    expect(w.get('[data-test="total"]').text()).toBe('NT$ 1,198')
    expect(badge(w)).toBe('2')
    await w.get('[data-test="decrease"]').trigger('click')
    expect(badge(w)).toBe('1')
    expect(w.get('[data-test="decrease"]').attributes('disabled')).toBeDefined()
  })

  it('delete asks for confirmation; cancel keeps the item', async () => {
    await addProduct(w, 0)
    expect(dialog()).toBeNull()
    await w.get('[data-test="remove"]').trigger('click')
    expect(dialog()).not.toBeNull()
    expect(dialog().textContent).toContain('無線藍牙耳機')
    await w.get('[data-test="cancel"]').trigger('click')
    expect(dialog()).toBeNull()
    expect(badge(w)).toBe('1')
  })

  it('delete confirmed removes the item', async () => {
    await addProduct(w, 0)
    await w.get('[data-test="remove"]').trigger('click')
    await w.get('[data-test="confirm"]').trigger('click')
    expect(dialog()).toBeNull()
    expect(badge(w)).toBe('0')
    expect(w.find('[data-test="empty"]').exists()).toBe(true)
    expect(w.get('[data-test="total"]').text()).toBe('NT$ 0')
  })

  it('checkout is disabled when the cart is empty', () => {
    expect(w.get('[data-test="checkout"]').attributes('disabled')).toBeDefined()
  })

  it('checkout shows confirmation dialog with quantity and total; cancel stays on shop', async () => {
    await addProduct(w, 0)
    await addProduct(w, 0)
    await w.get('[data-test="checkout"]').trigger('click')
    expect(w.get('[data-test="dialog-quantity"]').text()).toBe('2')
    expect(w.get('[data-test="dialog-total"]').text()).toBe('NT$ 5,998')
    await w.get('[data-test="cancel"]').trigger('click')
    expect(dialog()).toBeNull()
    expect(w.text()).toContain('精品商店')
  })
})

describe('loading state', () => {
  it('shows loading text before products arrive', async () => {
    vi.useFakeTimers()
    const pinia = createPinia()
    setActivePinia(pinia)
    const w = mount(App, { global: { plugins: [pinia] } })
    await flushPromises()
    expect(w.find('[data-test="loading"]').exists()).toBe(true)
    expect(w.findAll('h3')).toHaveLength(0)
    w.unmount()
    vi.useRealTimers()
  })
})

describe('checkout simulation', () => {
  let w
  beforeEach(async () => {
    w = await mountApp()
    await addProduct(w, 0) // 2999
    await addProduct(w, 0)
    await addProduct(w, 6) // 599
    await w.get('[data-test="checkout"]').trigger('click')
    await w.get('[data-test="confirm"]').trigger('click')
  })
  afterEach(() => { w.unmount(); vi.useRealTimers() })

  it('confirming the dialog opens the checkout page with summary', () => {
    expect(w.findAll('[data-test="line"]')).toHaveLength(2)
    expect(w.get('[data-test="quantity"]').text()).toBe('3')
    expect(w.get('[data-test="total"]').text()).toBe('NT$ 6,597')
  })

  it('back returns to shop and keeps the cart', async () => {
    await w.get('[data-test="back"]').trigger('click')
    expect(w.text()).toContain('精品商店')
    expect(useCartStore().totalQuantity).toBe(3)
  })

  it('pay shows processing, then success, and clears the cart', async () => {
    await w.get('[data-test="pay"]').trigger('click')
    expect(w.get('[data-test="pay"]').text()).toBe('處理中...')
    expect(w.get('[data-test="pay"]').attributes('disabled')).toBeDefined()
    await vi.advanceTimersByTimeAsync(2000)
    expect(w.get('[data-test="success"]').exists()).toBe(true)
    expect(w.text()).toContain('NT$ 6,597')
    expect(useCartStore().isEmpty).toBe(true)
    await w.get('[data-test="back"]').trigger('click')
    expect(badge(w)).toBe('0')
    expect(useProductStore().items).toHaveLength(8)
  })
})
