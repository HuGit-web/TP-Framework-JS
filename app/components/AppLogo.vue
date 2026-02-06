<template>
  <div class="logo-wrap">
    <svg class="logo-svg" width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <rect class="logo-bg" width="40" height="40" rx="8" />
      <text class="logo-initials" x="50%" y="50%" dominant-baseline="middle" text-anchor="middle">HG</text>
    </svg>
  </div>
</template>

<style scoped lang="scss">
.logo-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo-svg {
  display: block;
  transition: transform 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: rotate(-5deg) scale(1.05);
  }
}

.logo-bg {
  fill: #22c55e;
  transition: fill 0.3s ease;
  
  .logo-svg:hover & {
    fill: #4ade80;
  }
}

.logo-initials {
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 16px;
  font-weight: 700;
  fill: #0f1115;
  user-select: none;
}
</style>
