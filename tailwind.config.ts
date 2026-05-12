import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: 'var(--color-brand, #6366f1)',
        'brand-hover': 'var(--color-brand-hover, #4f46e5)',
        'text-primary': 'var(--color-text-primary, #f8fafc)',
        'text-secondary': 'var(--color-text-secondary, #94a3b8)',
        'text-tertiary': 'var(--color-text-tertiary, #64748b)',
        'layer-1': 'var(--color-layer-1, #0f172a)',
        'layer-2': 'var(--color-layer-2, #1e293b)',
        'layer-3': 'var(--color-layer-3, #334155)',
        success: 'var(--color-success, #22c55e)',
        error: 'var(--color-error, #ef4444)',
        warning: 'var(--color-warning, #f59e0b)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
