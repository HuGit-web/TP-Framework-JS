<template>
  <a :href="link" target="_blank" rel="noopener noreferrer" class="game-card-link">
    <div class="game-card">
      <div class="game-image">
        <NuxtImg :src="image" :alt="title" width="280" height="380" />
      </div>
      <div class="game-info">
        <h4 class="game-title">{{ title }}</h4>
        <span class="game-rank">#{{ rank }}</span>
      </div>
    </div>
  </a>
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
  rank: {
    type: Number,
    required: true
  },
  link: {
    type: String,
    required: true
  }
})
</script>

<style scoped lang="scss">
.game-card-link {
  text-decoration: none;
}

.game-card {
  min-width: 280px;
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

.game-image {
  width: 100%;
  height: 380px;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.game-info {
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.game-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
  color: #f3f4f6;
}

.game-rank {
  font-size: 20px;
  font-weight: 700;
  color: #22c55e;
}
</style>
