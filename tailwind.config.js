/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        none: '0px',
        DEFAULT: '0px',
      },
      colors: {
        'bg-1': 'var(--bg-1)',
        'bg-2': 'var(--bg-2)',
        'bg-3': 'var(--bg-3)',
        'border-strong': 'var(--border-strong)',
        'accent': 'var(--accent)',
        'accent-fg': 'var(--accent-fg)',
        'accent-secondary': 'var(--accent-secondary)',
        'muted': 'var(--muted)',
        'text-color': 'var(--text)',
      },
      fontFamily: {
        pixel: ['"Silkscreen"', 'monospace'],
        display: ['"Press Start 2P"', '"Silkscreen"', 'monospace'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        sans: ['"IBM Plex Mono"', 'monospace'],
      },
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
  ]
};
