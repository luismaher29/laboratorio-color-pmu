import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 16px 44px rgba(43, 26, 20, 0.10)',
        premium: '0 24px 70px rgba(43, 26, 20, 0.16)',
      },
      colors: {
        cream: '#FFF8EF',
        champagne: '#F4E3C1',
        gold: '#C79642',
        caramel: '#B9783A',
        cacao: '#5A3525',
        deepBrown: '#2B1A14',
        plum: '#35172F',
        text: '#1F1714',
        card: '#FFF4E3',
        success: '#5F7D55',
        successText: '#35502F',
      },
    },
  },
  plugins: [],
} satisfies Config;
