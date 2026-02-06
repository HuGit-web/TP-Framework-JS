<template>
  <section class="hero">
    <p class="badge">{{ badge }}</p>
    <h1 class="title">{{ title }}</h1>
    <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>

    <div v-if="$slots.actions" class="hero-actions">
      <slot name="actions" />
    </div>

    <div v-if="$slots.stats" class="stats">
      <slot name="stats" />
    </div>
  </section>
</template>

<script setup>
defineProps({
  badge: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  }
})
</script>
