import type { Metadata } from 'next';
import { Bricolage_Grotesque, Source_Serif_4 } from 'next/font/google';

import { ClientLayout } from './clientLayout';
import Analytics from '@/components/Analytics';
import RouteChangeTracker from '@/components/RouteChangeTracker';
import './globals.css';
import './styles.scss';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const serif = Source_Serif_4({ subsets: ['latin'], variable: '--font-serif', display: 'swap' });

const description =
	'Angga Hermawan is a fullstack developer in Jakarta building automation and digital products with React, Next.js, and TypeScript — including Undangan Syar\'i, a live invitation platform under Qurata.';

export const metadata: Metadata = {
	metadataBase: new URL('https://anggahermawan.com'),
	title: {
		default: 'Angga Hermawan — Fullstack Developer & Product Builder',
		template: '%s | Angga Hermawan',
	},
	description,
	keywords: [
		'Fullstack Developer',
		'Product Builder',
		'React',
		'Next.js',
		'TypeScript',
		'Automation',
		'Digital Products',
		'Jakarta',
		'Indonesia',
	],
	authors: [{ name: 'Angga Hermawan', url: 'https://anggahermawan.com' }],
	creator: 'Angga Hermawan',
	alternates: { canonical: '/' },
	openGraph: {
		type: 'website',
		locale: 'en_US',
		url: 'https://anggahermawan.com',
		siteName: 'Angga Hermawan',
		title: 'Angga Hermawan — Fullstack Developer & Product Builder',
		description,
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Angga Hermawan — Fullstack Developer & Product Builder',
		description,
	},
	robots: { index: true, follow: true },
};

const jsonLd = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Person',
			'@id': 'https://anggahermawan.com/#person',
			name: 'Angga Hermawan',
			url: 'https://anggahermawan.com',
			jobTitle: 'Fullstack Developer & Product Builder',
			description,
			address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
			knowsAbout: ['React', 'Next.js', 'TypeScript', 'Automation', 'Digital Products'],
			sameAs: ['https://github.com/anggaggaH', 'https://linkedin.com/in/angga-hermawan/'],
		},
		{
			'@type': 'WebSite',
			'@id': 'https://anggahermawan.com/#website',
			url: 'https://anggahermawan.com',
			name: 'Angga Hermawan',
			description,
			author: { '@id': 'https://anggahermawan.com/#person' },
		},
	],
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en' className={`${display.variable} ${serif.variable}`}>
			<body className='font-sans antialiased'>
				<a
					href='#main-content'
					className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10002] focus:rounded-md focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white'
				>
					Skip to content
				</a>
				<script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
				<Analytics />
				<RouteChangeTracker />
				<ClientLayout>{children}</ClientLayout>
			</body>
		</html>
	);
}
