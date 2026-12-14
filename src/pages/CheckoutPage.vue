<script setup>
import { useCartStore } from '../stores/cart'
import { useUiStore } from '../stores/ui'
import { useCheckout } from '../composables/useCheckout'
import { formatPrice } from '../utils/format'
import Header from '../components/ui/Header.vue'
import Button from '../components/ui/Button.vue'
import Card from '../components/ui/Card.vue'
import CardBody from '../components/ui/CardBody.vue'

const cart = useCartStore()
const ui = useUiStore()
const { paying, paid, order, pay } = useCheckout()
</script>

<template>
  <Header>結帳</Header>

  <Card v-if="paid" class="text-center">
    <CardBody>
      <p data-test="success" class="mb-2 text-xl font-bold text-success">結帳成功！感謝您的購買。</p>
      <p class="mb-5 text-muted">共 {{ order.quantity }} 件商品，總計 {{ formatPrice(order.total) }}</p>
      <Button data-test="back" @click="ui.goToShop()">回到商店</Button>
    </CardBody>
  </Card>

  <Card v-else-if="cart.isEmpty" class="text-center">
    <CardBody>
      <p data-test="empty" class="mb-5 text-muted">購物車是空的！</p>
      <Button data-test="back" @click="ui.goToShop()">回到商店</Button>
    </CardBody>
  </Card>

  <Card v-else>
    <CardBody>
      <h2 class="mb-4 text-xl font-bold">訂單確認</h2>
      <div v-for="item in cart.items" :key="item.product.id" data-test="line" class="flex justify-between border-b border-line-soft py-3 text-sm">
        <span>{{ item.product.name }} × {{ item.quantity }}</span>
        <span class="font-bold text-brand">{{ formatPrice(item.product.price * item.quantity) }}</span>
      </div>
      <p class="mt-4">商品數量: <b data-test="quantity">{{ cart.totalQuantity }}</b></p>
      <p class="mt-1 text-2xl font-bold">總計: <span data-test="total">{{ formatPrice(cart.totalPrice) }}</span></p>
      <p class="mt-3 text-sm text-muted">這是模擬結帳，不會產生真實付款。</p>
      <div class="mt-5 flex gap-2">
        <button type="button" data-test="back" class="cursor-pointer rounded-control border border-line px-4 py-2.5 text-sm text-muted" :disabled="paying" @click="ui.goToShop()">返回商店</button>
        <Button color="danger" class="flex-1 font-bold" :disabled="paying" data-test="pay" @click="pay">
          {{ paying ? '處理中...' : '確認付款' }}
        </Button>
      </div>
    </CardBody>
  </Card>
</template>
