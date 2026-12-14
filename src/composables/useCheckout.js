import { ref } from 'vue'
import { useCartStore } from '../stores/cart'
import { wait } from '../utils/wait'

// Simulasi pembayaran (delay 2 detik, tanpa API sungguhan)
export function useCheckout() {
  const cart = useCartStore()
  const paying = ref(false)
  const paid = ref(false)
  const order = ref(null) // snapshot pesanan setelah dibayar

  async function pay() {
    paying.value = true
    await wait(2000)
    order.value = { quantity: cart.totalQuantity, total: cart.totalPrice }
    cart.clear()
    paying.value = false
    paid.value = true
  }

  return { paying, paid, order, pay }
}
