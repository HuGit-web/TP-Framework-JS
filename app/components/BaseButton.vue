<template>
  <button @click="to && navigateTo(to)">
    <slot />
  </button>
</template>

<script setup>
defineProps({ to: String })
</script>
