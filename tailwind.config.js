/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      /* =========================================================
         DESIGN TOKENS — Ghosh Realtors
         Reference: T00
         All brand colours, typography scales and spacing tokens
         are centralised here. Update here to propagate globally.
      ========================================================= */
      colors: {
        // Core brand palette
        'bg-primary':    '#F3F1EB',
        'bg-secondary':  '#EEECE5',
        'bg-white':      '#FFFEFB',
        'bg-dark':       '#20211F',

        'text-primary':  '#242522',
        'text-secondary':'#77766F',
        'text-hero':     '#F8F7F2',

        'accent':        '#B5A276',
        'accent-light':  '#D4C5A0',
        'accent-dark':   '#8C7A55',

        'border-light':  '#DEDCD4',
        'border-medium': '#C8C4BA',
      },
      fontFamily: {
        // Serif — editorial headings (Cormorant Garamond via Google Fonts)
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        // Sans — body and UI text (Inter via Google Fonts)
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Editorial typographic scale
        'display-xl': ['clamp(3rem, 6vw, 5.5rem)',   { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(2rem, 4vw, 3.5rem)',   { lineHeight: '1.1',  letterSpacing: '-0.015em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'eyebrow':    ['0.6875rem', { lineHeight: '1.4', letterSpacing: '0.12em' }],
        'body-lg':    ['1.0625rem', { lineHeight: '1.7' }],
        'body-md':    ['0.9375rem', { lineHeight: '1.7' }],
        'body-sm':    ['0.8125rem', { lineHeight: '1.6' }],
        'label':      ['0.75rem',   { lineHeight: '1.4', letterSpacing: '0.08em' }],
      },
      spacing: {
        // Section vertical rhythm
        'section-y':    '7rem',
        'section-y-sm': '4rem',
        'container-x':  '2rem',
      },
      maxWidth: {
        'content':  '1280px',
        'editorial':'1100px',
        'narrow':   '680px',
      },
      transitionTimingFunction: {
        'editorial': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
      transitionDuration: {
        '350': '350ms',
      },
      backgroundImage: {
        // Gradient used for dark hero overlay
        'hero-overlay': 'linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.15) 100%)',
      },
    },
  },
  plugins: [],
};
