/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        noite: '#160b2e',
        rosa: '#ff2e88',
        ciano: '#2de2e6',
        ouro: '#ffd23f',
        papel: '#f4f4f0',
      },
      fontFamily: {
        pixel: ['VT323', 'monospace'],
        logo: ['Monoton', 'cursive'],
        corpo: ['Space Grotesk', 'sans-serif'],
      },
      keyframes: {
        entra: { from: { opacity: '0', transform: 'translateY(40px)' } },
        neon: { '50%': { filter: 'drop-shadow(0 0 18px #2de2e6)' } },
        bob: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        flutua: { '0%,100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-28px) rotate(14deg)' } },
        marquee: { to: { transform: 'translateX(-50%)' } },
        brilha: { '0%,100%': { opacity: '.2', transform: 'scale(.6)' }, '50%': { opacity: '1', transform: 'scale(1.2)' } },
        fluxo: { to: { backgroundPosition: '200% 0' } },
        pulsa: { '50%': { transform: 'scale(1.07)' } },
        pula: { '50%': { transform: 'translateY(-6px) rotate(8deg)' } },
        roda: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        entra: 'entra 1s ease-out both',
        'entra-1': 'entra 1s ease-out .3s both',
        titulo: 'entra 1s ease-out both',
        botao: 'entra 1s ease-out .4s both, pulsa 1.6s ease-in-out 1.4s infinite',
        pula: 'pula 1.4s ease-in-out infinite',
        'pula-2': 'pula 1.4s ease-in-out .7s infinite',
        roda: 'roda 14s linear infinite',
        'roda-lenta': 'roda 40s linear infinite',
        flutua: 'flutua 9s ease-in-out infinite',
        marquee: 'marquee 22s linear infinite',
        brilha: 'brilha 2.4s ease-in-out infinite',
        fluxo: 'fluxo 8s linear infinite',
        halo: 'pulsa 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
