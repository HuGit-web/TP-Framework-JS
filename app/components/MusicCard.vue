<template>
  <div class="music-card">
    <div class="music-image">
      <NuxtImg :src="image" :alt="title" width="160" height="160" />
    </div>
    <div class="music-info">
      <h4 class="music-title">{{ title }}</h4>
      <p class="music-artist">{{ artist }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  artist: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  }
})
</script>

<style scoped lang="scss">
.music-card {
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

.music-image {
  width: 100%;
  height: 160px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }
}

.music-info {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.music-title {
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  margin: 0;
  white-space: normal;
  word-break: break-word;
}

.music-artist {
  font-size: 12px;
  color: #9ca3af;
  margin: 0;
}
</style>
