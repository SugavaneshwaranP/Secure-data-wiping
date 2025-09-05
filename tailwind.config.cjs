module.exports = {
  content: ['./index.html','./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0f4c81',    // deep blue brand
        accent: '#00c2a8',     // teal accent
        danger: '#ef4444',
        glass: 'rgba(255,255,255,0.06)'
      },
      boxShadow: {
        'soft-lg': '0 10px 30px rgba(12, 18, 33, 0.28)',
        'neumorph': '8px 8px 20px rgba(12,18,33,0.08), -8px -8px 20px rgba(255,255,255,0.02)'
      },
      backdropBlur: {
        xs: '4px',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } }
      },
      animation: {
        float: 'float 6s ease-in-out infinite'
      }
    }
  },
  plugins: [require('@tailwindcss/forms'), require('tailwindcss-animate'), require('@tailwindcss/typography')],
}
