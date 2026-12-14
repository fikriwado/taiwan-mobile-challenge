import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import App from '../src/App.vue'
import { useNotificationStore } from '../src/stores/notifications'

describe('notification store', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    setActivePinia(createPinia())
  })
  afterEach(() => vi.useRealTimers())

  it('push adds a notification with default type success', () => {
    const store = useNotificationStore()
    store.push('hi')
    expect(store.items).toMatchObject([{ message: 'hi', type: 'success' }])
  })

  it('disappears automatically after 2 seconds', () => {
    const store = useNotificationStore()
    store.push('hi')
    vi.advanceTimersByTime(1999)
    expect(store.items).toHaveLength(1)
    vi.advanceTimersByTime(1)
    expect(store.items).toHaveLength(0)
  })

  it('dismiss removes only the given notification', () => {
    const store = useNotificationStore()
    store.push('a')
    store.push('b')
    store.dismiss(store.items[0].id)
    expect(store.items.map((n) => n.message)).toEqual(['b'])
  })
})

describe('notification on add to cart', () => {
  let w
  const addProduct = (i) => w.findAll('button').filter((b) => b.text() === '加入購物車')[i].trigger('click')
  const toasts = () => w.findAll('[data-test="toast"]').map((t) => t.text())

  beforeEach(async () => {
    vi.useFakeTimers()
    const pinia = createPinia()
    setActivePinia(pinia)
    w = mount(App, { global: { plugins: [pinia] }, attachTo: document.body })
    await vi.advanceTimersByTimeAsync(1500)
  })
  afterEach(() => { w.unmount(); vi.useRealTimers() })

  it('no toast before anything is added', () => {
    expect(toasts()).toEqual([])
  })

  it('shows a toast with the product name when added', async () => {
    await addProduct(0)
    expect(toasts()).toEqual(['已加入購物車：無線藍牙耳機'])
  })

  it('shows one toast per add and hides them after 2 seconds', async () => {
    await addProduct(0)
    await addProduct(0)
    await addProduct(1)
    expect(toasts()).toHaveLength(3)
    await vi.advanceTimersByTimeAsync(2000)
    expect(toasts()).toEqual([])
  })

  it('does not notify on quantity change or delete', async () => {
    await addProduct(0)
    await vi.advanceTimersByTimeAsync(2000)
    await w.get('[data-test="increase"]').trigger('click')
    await w.get('[data-test="remove"]').trigger('click')
    await w.get('[data-test="confirm"]').trigger('click')
    expect(toasts()).toEqual([])
  })
})
