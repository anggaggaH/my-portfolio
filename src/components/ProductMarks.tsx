/**
 * Product marks for the Qurata family, copied exactly from their sources:
 * - Qurata `q.` from qurata apps/website logo component.
 * - Qanaah Enso (lingkaran cukup) from family-finance brand component.
 * - Undangan Syar'i Tali Disambung 4A from the supplied logo assets.
 * Decorative here: the product name sits beside every mark, so each svg is
 * aria-hidden and carries no title.
 */

type MarkProps = { className?: string };

export function QurataMark({ className }: MarkProps) {
	return (
		<svg className={className} xmlns='http://www.w3.org/2000/svg' viewBox='0 0 56 52' fill='none' aria-hidden='true' focusable='false'>
			<path
				fill='#0e1c16'
				fillRule='evenodd'
				d='M22 6A14 14 0 1 1 22 34A14 14 0 1 1 22 6ZM22 13.5A6.5 6.5 0 1 0 22 26.5A6.5 6.5 0 1 0 22 13.5Z'
			/>
			<path fill='#0e1c16' d='M28.5 20H36V42.25A3.75 3.75 0 0 1 28.5 42.25Z' />
			<circle cx='44.75' cy='30.25' r='3.75' fill='#b08d3e' />
		</svg>
	);
}

export function QanaahMark({ className }: MarkProps) {
	return (
		<svg className={className} xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64' fill='none' aria-hidden='true' focusable='false'>
			<path fill='#2f6b4f' d='M53.25 47.65 L54.48 45.97 L55.56 44.18 L56.47 42.31 L57.22 40.36 L57.79 38.34 L58.18 36.29 L58.40 34.21 L58.43 32.12 L58.29 30.04 L57.98 27.97 L57.50 25.95 L56.86 23.97 L56.07 22.05 L55.14 20.21 L54.08 18.44 L52.89 16.77 L51.59 15.18 L50.18 13.70 L48.68 12.33 L47.09 11.06 L45.42 9.92 L43.68 8.89 L41.87 7.98 L40.01 7.20 L38.10 6.55 L36.14 6.03 L34.16 5.66 L32.15 5.43 L30.12 5.35 L28.09 5.42 L26.07 5.65 L24.07 6.04 L22.10 6.59 L20.17 7.30 L18.31 8.17 L16.53 9.20 L14.83 10.38 L13.24 11.70 L11.77 13.16 L10.43 14.75 L9.24 16.46 L8.20 18.27 L7.33 20.16 L6.63 22.13 L6.10 24.16 L5.75 26.22 L5.58 28.30 L5.59 30.39 L5.77 32.47 L6.13 34.53 L6.65 36.54 L7.32 38.51 L8.15 40.41 L9.11 42.23 L10.20 43.98 L11.42 45.63 L12.75 47.19 L14.18 48.64 L15.70 49.99 L17.31 51.23 L19.00 52.35 L20.76 53.35 L22.58 54.23 L24.46 54.97 L26.38 55.59 L28.34 56.07 L30.34 56.41 L32.35 56.60 L34.38 56.64 L36.41 56.53 L38.43 56.27 L40.42 55.84 L39.48 52.93 L37.51 52.45 L35.66 51.80 L33.94 51.00 L32.36 50.08 L30.88 49.63 L29.42 49.36 L27.99 48.98 L26.58 48.52 L25.21 47.95 L23.88 47.31 L22.59 46.57 L21.34 45.75 L20.15 44.85 L19.02 43.87 L17.95 42.81 L16.95 41.68 L16.03 40.47 L15.20 39.20 L14.45 37.86 L13.81 36.47 L13.27 35.02 L12.85 33.54 L12.56 32.01 L12.39 30.47 L12.35 28.92 L12.45 27.37 L12.69 25.83 L13.06 24.32 L13.57 22.85 L14.22 21.44 L14.98 20.10 L15.87 18.84 L16.87 17.66 L17.97 16.59 L19.16 15.62 L20.43 14.77 L21.76 14.03 L23.15 13.41 L24.58 12.92 L26.04 12.55 L27.52 12.30 L29.02 12.16 L30.51 12.14 L32.00 12.23 L33.48 12.43 L34.93 12.73 L36.36 13.12 L37.76 13.61 L39.12 14.20 L40.44 14.87 L41.72 15.62 L42.95 16.46 L44.13 17.38 L45.25 18.38 L46.30 19.46 L47.28 20.61 L48.18 21.83 L49.00 23.12 L49.72 24.48 L50.33 25.88 L50.84 27.34 L51.23 28.84 L51.50 30.36 L51.63 31.91 L51.64 33.46 L51.50 35.01 L51.23 36.54 L51.08 38.14 L51.32 39.97 L51.37 41.87 L51.21 43.80 L50.84 45.76 Z' />
			<path fill='#2f6b4f' d='M16.5 34.1 Q31.5 32.7 47.5 33.3 Q32 35.2 16.5 35.5 Q15.6 34.8 16.5 34.1 Z' />
			<circle cx='46.9' cy='52.3' r='3.4' fill='#b08d3e' />
		</svg>
	);
}

export function UndanganMark({ className }: MarkProps) {
	return (
		<svg className={className} xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240' fill='none' aria-hidden='true' focusable='false'>
			<path d='M30 196 C58 164, 72 128, 86 96 C102 60, 138 42, 168 56 C198 70, 206 108, 186 136 C167 163, 128 170, 104 148 C86 132, 88 104, 110 92 C134 79, 168 88, 210 50' fill='none' stroke='#0A2E23' strokeWidth='22' strokeLinecap='round' />
			<circle cx='104' cy='148' r='11' fill='#C19A3D' />
		</svg>
	);
}
