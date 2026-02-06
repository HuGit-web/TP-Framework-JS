<template>
  <div class="manga-card">
    <div class="manga-image">
      <NuxtImg :src="image" :alt="title" width="160" height="240" />
    </div>
    <div class="manga-info">
      <h4 class="manga-title">{{ title }}</h4>
      <p class="manga-status">{{ status }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default: 'Reading'
  }
})
</script>

<style scoped lang="scss">
.manga-card {
  min-width: 160px;
  scroll-snap-align: start;
  background: #1a1d24;
  border: 1px solid #2a2f3a;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.3s ease, border-color 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-8px);
    border-color: #22c55e;
  }
}

.manga-image {
  width: 100%;
  height: 240px;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.manga-info {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.manga-title {
  font-size: 14px;
  font-weight: 600;
  margin: 0;
  color: #f3f4f6;
}

.manga-status {
  font-size: 12px;
  color: #22c55e;
  margin: 0;
  font-weight: 500;
}
</style>
