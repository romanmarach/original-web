/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0a08',
        raised: '#13110b',
        gold: '#c6a15b',
        'gold-bright': '#e3c788',
        'gold-dim': '#8a743f',
        ivory: '#ede8dc',
        stone: '#a39b8b',
        line: 'rgba(198, 161, 91, 0.16)',
        'line-strong': 'rgba(198, 161, 91, 0.4)',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.21, 0.6, 0.35, 1)',
      },
    },
  },
  plugins: [],
}
