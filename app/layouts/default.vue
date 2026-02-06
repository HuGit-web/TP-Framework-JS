<script setup>
import { useThemeStore } from '~/stores/useThemeStore'

const themeStore = useThemeStore()
</script>

<template>
  <div class="page" :class="themeStore.themeClass">
    <MainHeader />
    <main class="container">
      <slot />
    </main>
    <MainFooter />
  </div>
</template>
