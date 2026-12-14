<template>
  <header class="mb-8 flex items-center justify-between gap-4 bg-inverse p-5 text-white">
    <h1 class="text-2xl font-bold"><slot /></h1>
    <slot name="action" />
  </header>
</template>
