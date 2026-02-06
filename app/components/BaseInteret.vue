<template>
  <div class="interet-section">
    <div class="interet-header">
      <Icon :name="icon" class="interet-icon" />
      <h3 class="interet-title">{{ title }}</h3>
    </div>
    <div class="interet-scroll">
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  }
})
</script>

<style scoped lang="scss">
.interet-section {
  margin-bottom: 32px;
}

.interet-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.interet-icon {
  font-size: 28px;
  color: #22c55e;
}

.interet-title {
  font-size: 22px;
  font-weight: 600;
  margin: 0;
  color: #f3f4f6;
}

.interet-scroll {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding: 8px 0 16px;
  scroll-snap-type: x mandatory;
  
  &::-webkit-scrollbar {
    height: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: #1a1d24;
    border-radius: 4px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #2a2f3a;
    border-radius: 4px;
    
    &:hover {
      background: #22c55e;
    }
  }
}
</style>
