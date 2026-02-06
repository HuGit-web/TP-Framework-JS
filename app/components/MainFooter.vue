<template>
  <footer class="footer">
    <div class="container footer-inner">
      <AppLogo />
      
      <div class="footer-newsletter">
        <h3 class="footer-title">Newsletter</h3>
        <p class="footer-description">Get occasional updates on new projects and articles.</p>
        <BaseNewsletter />
      </div>

      <nav class="nav">
        <NuxtLink to="/" class="nav-link">Home</NuxtLink>
        <NuxtLink to="/work" class="nav-link">Portfolio</NuxtLink>
        <NuxtLink to="/contact" class="nav-link">Contact</NuxtLink>
        <NuxtLink to="/about" class="nav-link">About</NuxtLink>
        <NuxtLink to="/skills" class="nav-link">Skills</NuxtLink>
      </nav>

      <p class="footer-copyright">© 2026 Hugo Benoit. All rights reserved.</p>
    </div>
  </footer>
</template>
