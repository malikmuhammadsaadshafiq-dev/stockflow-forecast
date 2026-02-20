import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1B365D',
        secondary: '#7C9A6D',
      },
      borderRadius: {
        custom: '4px',
      },
    },
  },
  
  plugins: [],
}
export default config
