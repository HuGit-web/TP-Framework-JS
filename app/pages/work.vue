<script setup>
import { useHoverState } from '~/composables/useHoverState'

const { isHovering, onMouseEnter, onMouseLeave } = useHoverState()
</script>

<template>
  <div>
    <PageHero
      badge="WORK"
      title="My Work"
      subtitle="A small selection of recent projects."
    />

    <section class="section">
      <div 
        class="project-card"
        @mouseenter="onMouseEnter"
        @mouseleave="onMouseLeave"
      >
        <div class="project-image">
          <NuxtImg src="/images/rpg-game.svg" alt="RPG game preview" width="600" height="200" />
          <div v-if="isHovering" class="project-overlay">
            <NuxtLink to="https://github.com/HuGit-web/Guild-Game" target="_blank" class="btn">
              View Project
            </NuxtLink>
          </div>
        </div>
        <div class="project-content">
          <h3 class="project-title">Guild Game</h3>
          <p class="project-description">A small RPG game project focusing on UI, interactions, and clean layouts.</p>
        </div>
      </div>
    </section>
  </div>
 </template>


