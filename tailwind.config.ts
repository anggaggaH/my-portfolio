import type { Config } from 'tailwindcss';

// Colors read from CSS variables (see globals.css) so the palette lives in one place.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
	content: ['./src/app/**/*.{js,ts,jsx,tsx}', './src/components/**/*.{js,ts,jsx,tsx}'],
	theme: {
		extend: {
			colors: {
				mist: token('mist'),
				surface: token('surface'),
				ink: token('ink'),
				slate: token('slate'),
				line: token('line'),
				edge: token('edge'),
				ok: token('ok'),
				cobalt: {
					DEFAULT: token('cobalt'),
					deep: token('cobalt-deep'),
					soft: token('cobalt-soft'),
				},
			},
			fontFamily: {
				sans: ['var(--font-display)', 'system-ui', 'sans-serif'],
				serif: ['var(--font-serif)', 'Georgia', 'serif'],
			},
		},
	},
	plugins: [],
};

export default config;
