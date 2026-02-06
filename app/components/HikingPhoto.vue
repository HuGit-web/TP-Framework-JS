<template>
  <div class="hiking-photo">
    <NuxtImg :src="image" :alt="title" width="300" height="300" />
  </div>
</template>

<script setup>
defineProps({
  image: {
    type: String,
    required: true
  },
  title: {
    type: String,
    default: 'Hiking Photo'
  }
})
</script>

<style scoped lang="scss">
.hiking-photo {
  min-width: 300px;
  height: 300px;
  scroll-snap-align: start;
  border-radius: 12px;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transition: transform 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: scale(1.05);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
</style>
