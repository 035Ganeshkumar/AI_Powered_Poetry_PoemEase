/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  safelist: [
    // Existing colors...
    'text-rose-600', 'text-blue-600', 'text-green-600', 
    'text-purple-600', 'text-gray-600', 'text-yellow-600',
    'border-rose-200', 'border-blue-200', 'border-green-200',
    'border-purple-200', 'border-gray-200', 'border-yellow-200',
    'bg-rose-50', 'bg-blue-50', 'bg-green-50',
    'bg-purple-50', 'bg-gray-50', 'bg-yellow-50',
    // Add new ones for the step components
    'prose', 'prose-lg',
    'bg-primary-25', 'text-poetry-ink',
    'bg-indigo-50', 'bg-purple-50', 'bg-pink-50',
    'border-indigo-200', 'border-purple-200', 'border-pink-200',
    'text-indigo-900', 'text-purple-900', 'text-pink-900',
    'btn-primary', 'btn-secondary'
  ],

  theme: {
    extend: {
      colors: {
        primary: {
          25: '#fefdf8',
          50: '#fef7ee',
          100: '#fdecd3',
          200: '#fbd5a5',
          300: '#f7b76d',
          400: '#f39332',
          500: '#f0770b',
          600: '#e15a06',
          700: '#ba4208',
          800: '#94350e',
          900: '#782e0f',
        },
        poetry: {
          cream: '#faf8f3',
          parchment: '#f4f1ea',
          ink: '#2c2826',
          gold: '#d4af37',
        }
      },
      fontFamily: {
        'serif': ['Crimson Text', 'serif'],
        'elegant': ['Playfair Display', 'serif'],
        'modern': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}