/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'neutral-warm': '#F5F3F0',
        'neutral-mid': '#E8E5E1',
        'charcoal': '#2C2C2C',
        'slate-deep': '#3A4347',
        'sage': '#7A9B7E',
        'sage-dark': '#5A7A5E',
        'earth': '#8B7355',
        'clay': '#9B8577',
        'moss': '#6B8E6F',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}
