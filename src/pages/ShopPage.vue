<script setup>
import { onMounted } from 'vue'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useUiStore } from '../stores/ui'
import { useNotify } from '../composables/useNotify'
import Header from '../components/ui/Header.vue'
import HeaderAction from '../components/ui/HeaderAction.vue'
import Button from '../components/ui/Button.vue'
import SearchInput from '../components/ui/SearchInput.vue'
import ProductCard from '../components/shop/ProductCard.vue'
import CartDrawer from '../components/shop/CartDrawer.vue'

const products = useProductStore()
const cart = useCartStore()
const ui = useUiStore()
const { notify } = useNotify()

function addToCart(product) {
  cart.add(product)
  notify(`已加入購物車：${product.name}`)
}

onMounted(() => {
  if (!products.items.length) products.load()
})
</script>

<template>
  <Header>
    精品商店
    <template #action>
      <HeaderAction>
        <Button variant="badge" color="danger" :badge="cart.totalQuantity" data-test="cart-button" @click="ui.openCart()">🛒 購物車</Button>
      </HeaderAction>
    </template>
  </Header>

  <SearchInput v-model="products.keyword" placeholder="搜尋商品" class="mb-8" />

  <p v-if="products.loading" data-test="loading" class="p-5 text-center text-muted">載入中...</p>
  <p v-else-if="!products.filtered.length" data-test="no-result" class="p-5 text-center text-muted">找不到符合的商品</p>
  <div v-else class="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-5">
    <ProductCard v-for="p in products.filtered" :key="p.id" :product="p" @add="addToCart" />
  </div>

  <CartDrawer />
</template>
