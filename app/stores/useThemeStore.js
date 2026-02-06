import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    isDarkMode: false,
  }),

  getters: {
    themeClass: (state) => state.isDarkMode ? 'dark' : 'light',
  },

  actions: {
    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode
      if (process.client) {
        localStorage.setItem('darkMode', this.isDarkMode)
      }
    },

    initializeFromStorage() {
      if (process.client) {
        const savedMode = localStorage.getItem('darkMode')
        if (savedMode !== null) {
          this.isDarkMode = savedMode === 'true'
        }
      }
    }
  }
})
