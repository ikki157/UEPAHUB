/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        'uepa-blue': {
          DEFAULT: '#2D3688',
          soft: '#EEF0FA',
        },
        'uepa-red': {
          DEFAULT: '#E30613',
          soft: '#FEECEE',
        },
        surface: '#FFFFFF',
        canvas: '#F4F6FA',
        ink: '#1E2235',
        muted: '#64748B',
        line: '#E8ECF4',
      },
    },
  },
  plugins: [],
}
