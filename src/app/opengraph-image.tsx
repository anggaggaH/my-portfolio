import { ImageResponse } from 'next/og';

export const alt = 'Angga Hermawan — Fullstack Developer & Product Builder';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
	return new ImageResponse(
		(
			<div
				style={{
					width: '100%',
					height: '100%',
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'center',
					padding: '72px',
					background: 'linear-gradient(135deg, #14213d 0%, #2147e8 130%)',
					color: '#ffffff',
					fontFamily: 'sans-serif',
				}}
			>
				<div style={{ fontSize: 28, letterSpacing: 4, textTransform: 'uppercase', opacity: 0.85 }}>
					Fullstack Developer · Product Builder · Jakarta
				</div>
				<div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02, marginTop: 28 }}>Angga Hermawan</div>
				<div style={{ fontSize: 38, lineHeight: 1.3, marginTop: 28, maxWidth: 920, opacity: 0.92 }}>
					I build automation and digital products end to end — React, Next.js, TypeScript.
				</div>
				<div style={{ fontSize: 28, marginTop: 44, opacity: 0.8 }}>anggahermawan.com · Since 2017 · 20 case studies</div>
			</div>
		),
		{ ...size }
	);
}
