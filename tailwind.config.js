/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#07122B',
          navy: '#0B1F4D',
          glow: '#12175A',
          sky: '#38BDF8',
          blue: '#0284C7',
          lavender: '#A5B4FC',
        },
        surface: {
          light: '#FFFFFF',
          page: '#F4F6FA',
          border: '#E3E8F0',
          ink: '#0F172A',
          muted: '#64748B',
        },
        tint: {
          blue: '#E6F2FB',
          indigo: '#EAEAFB',
          teal: '#E1F7F3',
          red: '#FDECEC',
          orange: '#FFF1E0',
        },
        status: {
          green: '#16A34A',
          amber: '#F59E0B',
          red: '#DC2626',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        'container': '1600px',
      },
      borderRadius: {
        'card': '16px',
        'btn': '12px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.36)',
        'card': '0 4px 20px -2px rgba(15, 23, 42, 0.05), 0 2px 6px -1px rgba(15, 23, 42, 0.03)',
        'card-hover': '0 12px 30px -4px rgba(15, 23, 42, 0.12), 0 4px 12px -2px rgba(15, 23, 42, 0.06)',
        'glow-blue': '0 0 50px -10px rgba(56, 189, 248, 0.3)',
      }
    },
  },
  plugins: [],
}

