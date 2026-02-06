<template>
  <NuxtLink :to="url" target="_blank" class="social-link">
    <NuxtImg :src="`/images/${icon}.svg`" :alt="label" width="20" height="20" />
  </NuxtLink>
</template>

<script setup>
defineProps({
  url: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  label: {
    type: String,
    required: true
  }
})
</script>
