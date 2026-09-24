/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        'primary-dark': '#1D4ED8',
        surface: '#FFFFFF',
        canvas: '#F6F8FC',
        muted: '#64748B',
        border: '#E2E8F0',
        accent: '#DBEAFE',
        danger: '#DC2626',
        success: '#16A34A',
        ink: '#172033',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        control: '10px',
      },
    },
  },
  plugins: [],
}

