import type { Config } from 'tailwindcss'

export default {
  content: [
    "./app/components/**/*.{js,vue,ts}",
    "./app/pages/**/*.{js,vue,ts}",
    "./app/layouts/**/*.{js,vue,ts}",
    "./app/*.vue",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config
