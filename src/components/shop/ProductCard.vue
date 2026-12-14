<script setup>
import Card from '../ui/Card.vue'
import CardImage from '../ui/CardImage.vue'
import CardBody from '../ui/CardBody.vue'
import Button from '../ui/Button.vue'
import { formatPrice } from '../../utils/format'

defineProps({ product: { type: Object, required: true } })
defineEmits(['add'])
</script>

<template>
  <Card>
    <CardImage />
    <CardBody>
      <h3 class="mb-2 text-lg font-bold">{{ product.name }}</h3>
      <p class="mb-4 text-xl font-bold text-brand">{{ formatPrice(product.price) }}</p>
      <Button class="w-full" @click="$emit('add', product)">加入購物車</Button>
    </CardBody>
  </Card>
</template>
