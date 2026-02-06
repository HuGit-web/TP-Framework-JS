<script setup>
import { useThemeStore } from '~/stores/useThemeStore'

const themeStore = useThemeStore()

onMounted(() => {
  themeStore.initializeFromStorage()
})
</script>

<template>
  <header id="main-header" class="header">
    <div class="container header-inner">
      <AppLogo />

      <nav class="nav">
        <NuxtLink to="/" class="nav-link">Home</NuxtLink>
        <NuxtLink to="/about" class="nav-link">About</NuxtLink>
        <NuxtLink to="/skills" class="nav-link">Skills</NuxtLink>
      </nav>

      <div class="header-actions">
        <!-- Theme toggle button using store -->
        <button 
          @click="themeStore.toggleDarkMode" 
          class="theme-toggle"
          :aria-label="themeStore.isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          {{ themeStore.isDarkMode ? '🌙' : '☀️' }}
        </button>
        
        <NuxtLink to="/work" class="btn btn-ghost">Portfolio</NuxtLink>
        <BaseButton class="btn" to="/contact">Contact</BaseButton>
      </div>
    </div>
  </header>
</template>

<style scoped>
.theme-toggle {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
  transition: transform 0.2s;
}

.theme-toggle:hover {
  transform: scale(1.1);
}
</style>
