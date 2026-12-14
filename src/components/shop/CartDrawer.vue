<script setup>
import { useCartStore } from '../../stores/cart'
import { useUiStore } from '../../stores/ui'
import { useConfirmDialog } from '../../composables/useConfirmDialog'
import { formatPrice } from '../../utils/format'
import Button from '../ui/Button.vue'
import Dialog from '../ui/Dialog.vue'
import CartItem from './CartItem.vue'

const cart = useCartStore()
const ui = useUiStore()

const removeDialog = useConfirmDialog((item) => cart.remove(item.product.id))
const checkoutDialog = useConfirmDialog(() => ui.goToCheckout())
</script>

<template>
  <div v-if="ui.cartOpen" class="fixed inset-0 z-40 bg-black/20" @click="ui.closeCart()" />

  <aside
    :class="['fixed top-0 right-0 z-50 h-screen w-full max-w-100 overflow-y-auto bg-surface p-5 shadow-drawer transition-transform duration-300', ui.cartOpen ? 'translate-x-0' : 'translate-x-full']"
    aria-label="購物車"
  >
    <div class="mb-5 flex items-center justify-between border-b border-line pb-4">
      <h2 class="text-xl font-bold">購物車</h2>
      <button type="button" data-test="close-cart" aria-label="關閉" class="cursor-pointer text-2xl text-muted" @click="ui.closeCart()">×</button>
    </div>

    <p v-if="cart.isEmpty" data-test="empty" class="mt-12 text-center text-muted">購物車是空的</p>
    <CartItem
      v-for="item in cart.items"
      :key="item.product.id"
      :item="item"
      @increase="cart.increase(item.product.id)"
      @decrease="cart.decrease(item.product.id)"
      @remove="removeDialog.ask(item)"
    />

    <div class="mt-5 border-t-2 border-line pt-5">
      <p class="text-center text-2xl font-bold">總計: <span data-test="total">{{ formatPrice(cart.totalPrice) }}</span></p>
      <Button color="danger" class="mt-4 w-full py-4 text-base font-bold" :disabled="cart.isEmpty" data-test="checkout" @click="checkoutDialog.ask()">結帳</Button>
    </div>
  </aside>

  <Dialog :open="removeDialog.isOpen.value" title="刪除商品" confirm-text="刪除" @confirm="removeDialog.confirm" @cancel="removeDialog.cancel">
    確定要將「{{ removeDialog.target.value?.product.name }}」從購物車移除嗎？
  </Dialog>

  <Dialog :open="checkoutDialog.isOpen.value" title="確認結帳" confirm-text="前往結帳" @confirm="checkoutDialog.confirm" @cancel="checkoutDialog.cancel">
    <p>商品數量: <b data-test="dialog-quantity">{{ cart.totalQuantity }}</b></p>
    <p>總計: <b data-test="dialog-total">{{ formatPrice(cart.totalPrice) }}</b></p>
  </Dialog>
</template>
