<script setup>
const { locale, setLocale } = useI18n()

const toggleLanguage = () => {
  setLocale(locale.value === 'en' ? 'fr' : 'en')
}
</script>

<template>
  <div>
    <div class="language-switch">
      <span class="language-label">{{ $t('index.language') }}:</span>
      <button class="language-toggle" type="button" @click="toggleLanguage">
        <span class="toggle-option" :class="{ active: locale === 'en' }">EN</span>
        <span class="toggle-option" :class="{ active: locale === 'fr' }">FR</span>
      </button>
    </div>

    <PageHero
      :badge="$t('index.badge')"
      :title="$t('index.title')"
      :subtitle="$t('index.subtitle')"
      id="intro"
    >
      <template #actions>
        <BaseButton class="btn" to="/contact">{{ $t('index.hireMe') }}</BaseButton>
        <BaseButton class="btn btn-ghost" to="/work">{{ $t('index.myWork') }}</BaseButton>
      </template>
      <template #stats>
        <div>
          <p class="stat-number">1+</p>
          <p class="stat-label">{{ $t('index.years') }}</p>
        </div>
        <div>
          <p class="stat-number">2</p>
          <p class="stat-label">{{ $t('index.projects') }}</p>
        </div>
      </template>
    </PageHero>

    <section class="section" id="work">
      <h2 class="section-title">{{ $t('index.aboutTitle') }}</h2>
      <p class="section-text">
        {{ $t('index.aboutText') }}
      </p>
    </section>

    <section class="section" id="contact">
      <h2 class="section-title">{{ $t('index.contactTitle') }}</h2>
      <p class="section-text">etudiant.hbp@proton.me</p>
      <SocialLinks />
    </section>
  </div>
</template>

<style scoped>
.language-switch {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.language-label {
  font-weight: 600;
  color: var(--color-primary);
}

.language-toggle {
  display: flex;
  background: var(--color-bg-dark);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 2px;
  cursor: pointer;
  transition: all 0.3s;
}

.toggle-option {
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-muted);
  transition: all 0.3s;
}

.toggle-option.active {
  background: var(--color-primary);
  color: white;
}
</style>
