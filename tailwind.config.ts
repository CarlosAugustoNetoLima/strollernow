import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Backgrounds (camadas de profundidade)
        background: {
          DEFAULT: '#0A0A0F',
          secondary: '#13131A',
          tertiary: '#1C1C24',
          elevated: '#24242E',
        },
        // Cores de destaque (logo)
        accent: {
          blue: {
            DEFAULT: '#136DEB',
            dark: '#0D5AC0',
            glow: 'rgba(19, 109, 235, 0.3)',
          },
          red: {
            DEFAULT: '#DC2626',
            glow: 'rgba(220, 38, 38, 0.3)',
          },
        },
        // Textos
        foreground: {
          DEFAULT: '#FAFAFA',
          secondary: '#A1A1AA',
          muted: '#71717A',
        },
        // Bordas
        border: {
          subtle: 'rgba(255, 255, 255, 0.06)',
          DEFAULT: 'rgba(255, 255, 255, 0.1)',
          focus: '#136DEB',
        },
        // Glassmorphism
        glass: {
          bg: 'rgba(255, 255, 255, 0.03)',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        // Status
        status: {
          success: '#10B981',
          warning: '#F59E0B',
          error: '#EF4444',
          info: '#3B82F6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'display': ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'heading-1': ['36px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading-2': ['24px', { lineHeight: '1.3' }],
        'heading-3': ['20px', { lineHeight: '1.4' }],
        'body': ['16px', { lineHeight: '1.6' }],
        'small': ['14px', { lineHeight: '1.5' }],
        'caption': ['12px', { lineHeight: '1.5' }],
      },
      borderRadius: {
        'card': '16px',
        'button': '8px',
        'input': '8px',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0, 0, 0, 0.4)',
        'card-hover': '0 8px 32px rgba(19, 109, 235, 0.15)',
        'glow-blue': '0 0 20px rgba(19, 109, 235, 0.4)',
        'glow-red': '0 0 20px rgba(220, 38, 38, 0.4)',
      },
      backdropBlur: {
        'glass': '20px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(19, 109, 235, 0.4)' },
          '50%': { boxShadow: '0 0 30px rgba(19, 109, 235, 0.6)' },
        },
      },
    },
  },
  plugins: [
    function({ addComponents, theme }: { addComponents: Function; theme: Function }) {
      addComponents({
        '.glass-card': {
          background: 'linear-gradient(145deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          borderRadius: '16px',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.4)',
          transition: 'all 0.3s ease',
        },
        '.glass-card:hover': {
          borderColor: 'rgba(19, 109, 235, 0.3)',
          boxShadow: '0 8px 32px rgba(19, 109, 235, 0.15)',
          transform: 'translateY(-4px)',
        },
        '.btn-primary': {
          background: 'linear-gradient(135deg, #136DEB, #0D5AC0)',
          color: 'white',
          borderRadius: '8px',
          padding: '12px 24px',
          fontWeight: '500',
          boxShadow: '0 4px 14px rgba(19, 109, 235, 0.4)',
          transition: 'all 0.2s ease',
        },
        '.btn-primary:hover': {
          boxShadow: '0 6px 20px rgba(19, 109, 235, 0.6)',
          transform: 'translateY(-1px)',
        },
        '.btn-secondary': {
          background: 'transparent',
          border: '1px solid #DC2626',
          color: '#DC2626',
          borderRadius: '8px',
          padding: '12px 24px',
          fontWeight: '500',
          transition: 'all 0.2s ease',
        },
        '.btn-secondary:hover': {
          background: 'rgba(220, 38, 38, 0.1)',
          boxShadow: '0 0 20px rgba(220, 38, 38, 0.3)',
        },
        '.btn-ghost': {
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          color: '#FAFAFA',
          borderRadius: '8px',
          padding: '12px 24px',
          fontWeight: '500',
          transition: 'all 0.2s ease',
        },
        '.btn-ghost:hover': {
          background: 'rgba(255, 255, 255, 0.1)',
        },
        '.text-gradient': {
          background: 'linear-gradient(135deg, #136DEB, #60A5FA)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        },
        '.section-padding': {
          paddingTop: '80px',
          paddingBottom: '80px',
        },
      });
    },
  ],
} satisfies Config;
