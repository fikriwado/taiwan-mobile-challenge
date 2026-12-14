import { createPinia, setActivePinia } from 'pinia'
import { useConfirmDialog } from '../src/composables/useConfirmDialog'
import { useCheckout } from '../src/composables/useCheckout'
import { useCartStore } from '../src/stores/cart'

describe('useConfirmDialog', () => {
  it('is closed at first', () => {
    expect(useConfirmDialog().isOpen.value).toBe(false)
  })

  it('ask opens, confirm runs callback with target and closes', () => {
    const onConfirm = vi.fn()
    const d = useConfirmDialog(onConfirm)
    d.ask({ id: 1 })
    expect(d.isOpen.value).toBe(true)
    d.confirm()
    expect(onConfirm).toHaveBeenCalledWith({ id: 1 })
    expect(d.isOpen.value).toBe(false)
  })

  it('cancel closes without running callback', () => {
    const onConfirm = vi.fn()
    const d = useConfirmDialog(onConfirm)
    d.ask()
    d.cancel()
    expect(d.isOpen.value).toBe(false)
    expect(onConfirm).not.toHaveBeenCalled()
  })
})

describe('useCheckout', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    setActivePinia(createPinia())
  })
  afterEach(() => vi.useRealTimers())

  it('pays: processing, then paid with order snapshot, and clears the cart', async () => {
    const cart = useCartStore()
    cart.add({ id: 1, name: 'A', price: 100 })
    cart.add({ id: 1, name: 'A', price: 100 })
    const { paying, paid, order, pay } = useCheckout()

    const promise = pay()
    expect(paying.value).toBe(true)
    expect(paid.value).toBe(false)

    await vi.advanceTimersByTimeAsync(2000)
    await promise
    expect(paying.value).toBe(false)
    expect(paid.value).toBe(true)
    expect(order.value).toEqual({ quantity: 2, total: 200 })
    expect(cart.isEmpty).toBe(true)
  })
})
