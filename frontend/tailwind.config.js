/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			brand: {
  				'authority-blue': '#1A2B48',
  				'transmuter-violet': '#6A4C93',
  				'energy-orange': '#FF8C42',
  				'evolution-green': '#43AA8B',
  				'carbon-black': '#121212'
  			},
  			background: {
  				DEFAULT: '#121212',
  				paper: '#1A1A1A',
  				subtle: '#0A0A0A'
  			},
  			border: 'rgba(255, 255, 255, 0.1)',
  			input: 'rgba(255, 255, 255, 0.1)',
  			ring: 'rgba(106, 76, 147, 0.5)',
  			foreground: '#F5F5F7',
  			card: {
  				DEFAULT: 'rgba(255, 255, 255, 0.05)',
  				foreground: '#F5F5F7'
  			},
  			popover: {
  				DEFAULT: '#1A1A1A',
  				foreground: '#F5F5F7'
  			},
  			primary: {
  				DEFAULT: '#FF8C42',
  				foreground: '#121212'
  			},
  			secondary: {
  				DEFAULT: '#6A4C93',
  				foreground: '#F5F5F7'
  			},
  			muted: {
  				DEFAULT: '#52525B',
  				foreground: '#A1A1AA'
  			},
  			accent: {
  				DEFAULT: '#43AA8B',
  				foreground: '#121212'
  			},
  			destructive: {
  				DEFAULT: '#EF4444',
  				foreground: '#F5F5F7'
  			},
  			chart: {
  				'1': '#FF8C42',
  				'2': '#6A4C93',
  				'3': '#43AA8B',
  				'4': '#1A2B48',
  				'5': '#F5F5F7'
  			}
  		},
  		fontFamily: {
  			heading: ['Playfair Display', 'serif'],
  			body: ['Manrope', 'sans-serif'],
  			mono: ['JetBrains Mono', 'monospace']
  		},
  		borderRadius: {
  			lg: '0.75rem',
  			md: '0.5rem',
  			sm: '0.25rem'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: { height: '0' },
  				to: { height: 'var(--radix-accordion-content-height)' }
  			},
  			'accordion-up': {
  				from: { height: 'var(--radix-accordion-content-height)' },
  				to: { height: '0' }
  			},
  			'fade-up': {
  				'0%': { opacity: '0', transform: 'translateY(20px)' },
  				'100%': { opacity: '1', transform: 'translateY(0)' }
  			},
  			'fade-in': {
  				'0%': { opacity: '0' },
  				'100%': { opacity: '1' }
  			},
  			'slide-in-right': {
  				'0%': { transform: 'translateX(100%)' },
  				'100%': { transform: 'translateX(0)' }
  			},
  			'pulse-glow': {
  				'0%, 100%': { boxShadow: '0 0 20px rgba(106, 76, 147, 0.3)' },
  				'50%': { boxShadow: '0 0 40px rgba(106, 76, 147, 0.6)' }
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'fade-up': 'fade-up 0.6s ease-out forwards',
  			'fade-in': 'fade-in 0.4s ease-out forwards',
  			'slide-in-right': 'slide-in-right 0.5s ease-out',
  			'pulse-glow': 'pulse-glow 2s ease-in-out infinite'
  		},
  		backdropBlur: {
  			xs: '2px'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}
